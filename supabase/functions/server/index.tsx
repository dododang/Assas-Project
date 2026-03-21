import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2.49.8";

const app = new Hono();
const BUCKET_NAME = 'make-08576cb3';

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Explicit OPTIONS handler just in case
app.options("*", (c) => c.text('', 204));

// Create Supabase client with service role key lazily
const getSupabase = () => createClient(
  Deno.env.get('SUPABASE_URL') || '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
);

// Health check endpoint
app.get("/make-server-08576cb3/health", (c) => {
  return c.json({ status: "ok" });
});

// Signup endpoint
app.post("/make-server-08576cb3/signup", async (c) => {
  try {
    const supabase = getSupabase();
    const body = await c.req.json();
    const { email, password, role, name, studentId, professorId, birthDate, photos } = body;

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: {
        role,
        name,
        studentId,
        professorId,
        birthDate,
      },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true,
    });

    if (error) {
      if (error.code === 'email_exists') {
        return c.text('이미 가입된 이메일입니다.', 400);
      }
      console.error('Signup error:', error);
      return c.text(error.message, 400);
    }

    // Store additional data in KV store
    const userId = data.user.id;
    
    let uploadedPhotoPaths = {};
    if (role === 'student' && photos) {
      try {
        for (const [type, base64Data] of Object.entries(photos)) {
          if (typeof base64Data === 'string' && base64Data.startsWith('data:image')) {
            const matches = base64Data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
            if (!matches || matches.length !== 3) continue;

            const mimeType = matches[1];
            const imageBuffer = Uint8Array.from(atob(matches[2]), c => c.charCodeAt(0));
            const extension = mimeType.split('/')[1] || 'jpeg';
            const filePath = `students/${userId}/${type}.${extension}`;

            const { data: uploadData, error: uploadError } = await supabase.storage
              .from(BUCKET_NAME)
              .upload(filePath, imageBuffer, {
                contentType: mimeType,
                upsert: true
              });

            if (uploadError) {
              console.error(`Failed to upload ${type} photo:`, uploadError);
            } else {
              uploadedPhotoPaths[type] = uploadData.path;
            }
          }
        }
        // Store student face photo paths
        await kv.set(`user:${userId}:photos`, JSON.stringify(uploadedPhotoPaths));
      } catch (err) {
        console.error('Error processing photos:', err);
      }
    }

    // Store user profile
    await kv.set(`user:${userId}:profile`, JSON.stringify({
      role,
      name,
      studentId,
      professorId,
      birthDate,
      email,
    }));

    return c.json({ success: true, userId });
  } catch (error) {
    console.error('Signup error:', error);
    return c.text(`Signup failed: ${error}`, 500);
  }
});

// Resolve email from studentId/professorId
app.post("/make-server-08576cb3/resolve-email", async (c) => {
  try {
    const { loginId, role } = await c.req.json();
    
    // Find matching user profile
    const users = await kv.getByPrefix("user:");
    
    let resolvedEmail = null;
    
    // Iterate through key-values to find matching profile
    for (const val of users) {
      try {
        const profile = typeof val === 'string' ? JSON.parse(val) : val;
        if (profile && profile.role === role) {
          if (role === 'student' && profile.studentId === loginId) {
            resolvedEmail = profile.email;
            break;
          } else if (role === 'professor' && profile.professorId === loginId) {
            resolvedEmail = profile.email;
            break;
          }
        }
      } catch (e) {
        // Ignore parsing errors for non-profile keys
      }
    }
    
    if (resolvedEmail) {
      return c.json({ success: true, email: resolvedEmail });
    } else {
      return c.json({ success: false, error: "User not found" }, 404);
    }
  } catch (error) {
    console.error('Resolve email error:', error);
    return c.text(`Failed to resolve email: ${error}`, 500);
  }
});

// Send verification email
app.post("/make-server-08576cb3/send-verification", async (c) => {
  try {
    const { email } = await c.req.json();
    
    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store code in KV with 10 minute expiry
    await kv.set(`verification:${email}`, code);
    
    // TODO: Send email via email service (e.g., SendGrid, AWS SES)
    // For now, just return the code (in production, this should be sent via email)
    
    return c.json({ success: true, code }); // Remove 'code' in production
  } catch (error) {
    console.error('Send verification error:', error);
    return c.text(`Failed to send verification: ${error}`, 500);
  }
});

// Face recognition endpoint (requires AWS Rekognition credentials)
app.post("/make-server-08576cb3/recognize-face", async (c) => {
  try {
    const { photo, courseId } = await c.req.json();
    
    // TODO: Implement AWS Rekognition integration
    // 1. Get enrolled student face photos from storage
    // 2. Call AWS Rekognition to compare faces
    // 3. Return matched student IDs with confidence scores
    
    // For now, return mock data
    return c.json({
      success: true,
      matches: [
        { studentId: "20240101", confidence: 95.5 },
        { studentId: "20240102", confidence: 92.3 },
      ],
    });
  } catch (error) {
    console.error('Face recognition error:', error);
    return c.text(`Face recognition failed: ${error}`, 500);
  }
});

// Get course data
app.get("/make-server-08576cb3/courses", async (c) => {
  try {
    const courses = await kv.getByPrefix("course:");
    return c.json({ success: true, courses });
  } catch (error) {
    console.error('Get courses error:', error);
    return c.text(`Failed to get courses: ${error}`, 500);
  }
});

// Create attendance record
app.post("/make-server-08576cb3/attendance", async (c) => {
  try {
    const body = await c.req.json();
    const { courseId, studentId, date, status, attendanceRate } = body;
    
    const key = `attendance:${courseId}:${studentId}:${date}`;
    await kv.set(key, JSON.stringify({ status, attendanceRate, timestamp: new Date().toISOString() }));
    
    return c.json({ success: true });
  } catch (error) {
    console.error('Create attendance error:', error);
    return c.text(`Failed to create attendance: ${error}`, 500);
  }
});

// Initialize Supabase Storage
const initializeStorage = async () => {
  try {
    const supabase = getSupabase();
    const { data: buckets, error } = await supabase.storage.listBuckets();
    if (error) {
      console.error('Error listing buckets:', error);
      return;
    }
    const bucketExists = buckets?.some(bucket => bucket.name === BUCKET_NAME);
    if (!bucketExists) {
      console.log(`Creating bucket ${BUCKET_NAME}...`);
      await supabase.storage.createBucket(BUCKET_NAME, { public: false });
    }
  } catch (error) {
    console.error('Failed to initialize storage:', error);
  }
};

// Start the server
initializeStorage().then(() => {
  console.log("Storage initialized");
});

Deno.serve(app.fetch);