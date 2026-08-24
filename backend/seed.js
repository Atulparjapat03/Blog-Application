const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Blog = require('./models/Blog');

dotenv.config();

const seedData = async () => {
  try {
    const connUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/blogapp';
    await mongoose.connect(connUri);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany();
    await Blog.deleteMany();
    console.log('Cleared existing data.');

    // Create seed users
    const user1 = await User.create({
      name: 'Sarah Connor',
      email: 'sarah@example.com',
      password: 'password123',
      bio: 'Full-stack developer & tech writer passionate about React and Node.js.',
    });

    const user2 = await User.create({
      name: 'Alex Mercer',
      email: 'alex@example.com',
      password: 'password123',
      bio: 'UI/UX designer & frontend engineer building clean modern user experiences.',
    });

    console.log('Created Seed Users: sarah@example.com, alex@example.com (password: password123)');

    // Create seed blogs
    await Blog.create([
      {
        title: 'Structuring REST APIs with Express, Mongoose, and JWT',
        content: `When a full-stack application grows beyond a few endpoints, keeping routes, controllers, and auth guards separated saves hours of debugging later.

## Clean Layer Boundaries

Instead of putting database queries inside route definitions, keep each layer focused on one responsibility:

1. **Routes** map HTTP methods and URLs to middleware and controllers.
2. **Middleware** verifies JWT tokens and attaches \`req.user\` before protected handlers run.
3. **Controllers** validate inputs, enforce resource ownership, and return consistent status codes.
4. **Models** define schema rules, indexes, and password hashing hooks.

## Enforcing Resource Ownership

Checking authentication alone is never enough for \`PUT\` or \`DELETE\` routes. Every mutation should verify that the signed-in user actually owns the document:

\`\`\`javascript
if (blog.author.toString() !== req.user._id.toString()) {
  return res.status(403).json({
    success: false,
    message: 'Forbidden: you cannot modify another author\\'s post',
  });
}
\`\`\`

> Returning \`403 Forbidden\` for unauthorized ownership attempts keeps authorization predictable for both API clients and UI guards.`,
        category: 'Development',
        tags: ['react', 'express', 'mongodb', 'fullstack'],
        author: user1._id,
      },
      {
        title: 'Practical UI Hierarchy: Spacing, Contrast, and Readability',
        content: `Good interface design rarely comes from adding more visual effects. Most readability gains come from consistent spacing, clear typography scale, and restrained color contrast.

## Three Principles That Hold Up

- **Limit your palette:** Use neutral slate surfaces for reading areas and reserve accent colors for primary actions and active states.
- **Give text room to breathe:** Long-form content reads best around 65–75 characters per line with generous line height.
- **Keep card metadata predictable:** Placing category, read time, title, excerpt, and author in consistent positions helps readers scan lists quickly.

## Light Surfaces Done Right

Subtle \`1px\` borders paired with soft shadows separate cards from the page background without needing heavy gradients or blur effects.`,
        category: 'Design',
        tags: ['ui', 'css', 'tailwind', 'design'],
        author: user2._id,
      },
      {
        title: 'Understanding the JavaScript Event Loop and Async/Await',
        content: `JavaScript executes on a single main thread, yet Node.js servers and React apps handle thousands of concurrent operations smoothly. The key is how the call stack, microtask queue, and callback queue work together.

## Execution Order in Practice

When an \`async\` function hits an \`await\`, execution pauses only for that function and resumes in the **microtask queue** once the promise settles:

\`\`\`javascript
console.log('1. Sync start');

Promise.resolve().then(() => console.log('3. Microtask'));

setTimeout(() => console.log('4. Macrotask'), 0);

console.log('2. Sync end');
\`\`\`

## Key Takeaways

- Synchronous code always finishes before queued microtasks run.
- Microtasks (like \`Promise.then\` and \`await\` continuations) drain before the next timer or I/O callback.
- Avoid blocking the call stack with heavy synchronous loops on your Express server.`,
        category: 'Technology',
        tags: ['javascript', 'async', 'nodejs'],
        author: user1._id,
      },
    ]);

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
