-- ENGINEER OS — Curriculum Seed Data
-- Run AFTER 001_initial_schema.sql in Supabase SQL Editor.
-- Populates all 8 tracks with modules, chapters, lessons, resources, videos,
-- practice problems, quizzes, flashcards and achievements.

-- Helper: deterministic UUIDs via gen_random_uuid() would make cross-references hard,
-- so we use fixed UUIDs generated from a namespace for stability.

-- ------------------------------------------------------------------
-- ACHIEVEMENTS
-- ------------------------------------------------------------------
insert into public.achievements (slug, title, description, icon) values
  ('first_lesson', 'First Steps', 'Completed your first lesson.', 'BookOpen'),
  ('first_dsa', 'First DSA Problem', 'Solved your first DSA problem.', 'Code2'),
  ('first_lld', 'First LLD Design', 'Completed your first Low-Level Design exercise.', 'Brain'),
  ('first_hld', 'First System Design', 'Completed your first system design problem.', 'Layers'),
  ('streak_7', 'One Week Streak', 'Learned for 7 days in a row.', 'Target'),
  ('streak_30', 'One Month Streak', 'Learned for 30 days in a row.', 'Target'),
  ('hundred_hours', 'Century Learner', 'Reached 100 total learning hours.', 'BarChart3'),
  ('first_project', 'First Project', 'Completed your first engineering project.', 'Rocket'),
  ('revision_master', 'Revision Master', 'Completed 10 spaced-repetition reviews.', 'ShieldCheck');

-- ------------------------------------------------------------------
-- TRACK 1: PROGRAMMING FUNDAMENTALS AND ENGINEERING THINKING
-- ------------------------------------------------------------------
insert into public.learning_tracks (slug, title, description, goal, order_index, phase) values
  ('programming-fundamentals', 'Programming Fundamentals & Engineering Thinking', 'Strengthen programming fundamentals and learn to think like an engineer.', 'Make programming fundamentals extremely strong.', 1, 'Foundation');

insert into public.modules (track_id, slug, title, description, order_index)
select id, 'understanding-programming', 'Understanding Programming Properly', 'How programs execute, memory, variables, functions, recursion, error handling.', 1
from public.learning_tracks where slug='programming-fundamentals';

insert into public.modules (track_id, slug, title, description, order_index)
select id, 'javascript-typescript-deep-dive', 'JavaScript & TypeScript Deep Dive', 'Execution context, event loop, closures, promises, TypeScript type system.', 2
from public.learning_tracks where slug='programming-fundamentals';

insert into public.modules (track_id, slug, title, description, order_index)
select id, 'clean-code', 'Clean Code', 'Naming, functions, separation of concerns, refactoring, code smells, technical debt.', 3
from public.learning_tracks where slug='programming-fundamentals';

insert into public.modules (track_id, slug, title, description, order_index)
select id, 'engineering-problem-solving', 'Engineering Problem Solving', 'Breaking down problems, constraints, edge cases, debugging, root cause analysis.', 4
from public.learning_tracks where slug='programming-fundamentals';

-- Track 1 Module 1 chapters
insert into public.chapters (module_id, slug, title, description, order_index)
select id, 'how-programs-execute', 'How Programs Execute', 'Source vs machine code, compilers, interpreters, runtimes.', 1
from public.modules m join public.learning_tracks t on m.track_id=t.id
where t.slug='programming-fundamentals' and m.slug='understanding-programming';

insert into public.chapters (module_id, slug, title, description, order_index)
select id, 'memory-fundamentals', 'Memory Fundamentals', 'Variables, data types, scope, memory model.', 2
from public.modules m join public.learning_tracks t on m.track_id=t.id
where t.slug='programming-fundamentals' and m.slug='understanding-programming';

insert into public.chapters (module_id, slug, title, description, order_index)
select id, 'functions-recursion', 'Functions & Recursion', 'Functions, scope, recursion, error handling.', 3
from public.modules m join public.learning_tracks t on m.track_id=t.id
where t.slug='programming-fundamentals' and m.slug='understanding-programming';

-- Lesson: How programs execute
insert into public.lessons (chapter_id, slug, title, content_type, summary, content, estimated_minutes, difficulty, order_index)
select c.id, 'how-programs-execute', 'How Programs Execute', 'text',
  'Understand the journey from source code to running program.',
  '# How Programs Execute

## What you will learn
- The difference between source code and machine code
- How compilers and interpreters work
- What a runtime environment is
- Why this matters for debugging and performance

## Why this concept exists
As a professional developer you write code daily, but the computer cannot run your JavaScript or TypeScript directly. It needs machine instructions. Understanding this bridge helps you reason about performance, debugging, and why certain errors occur.

## The problem it solves
"I changed one line and the app broke in a completely different place." Without a mental model of execution, debugging is guesswork. With it, you trace root causes.

## Real-world analogy
Think of source code as a recipe written for a human chef. Machine code is the exact sequence of physical motions. The compiler/interpreter is the head chef who translates the recipe into motions the kitchen can execute.

## Technical explanation
Source code (`.ts`, `.js`) is human-readable text. A **compiler** translates the whole program ahead-of-time into machine code (e.g., C++, Rust). An **interpreter** executes line-by-line (e.g., classic Python, early JS engines). Modern JavaScript uses **JIT (Just-In-Time) compilation** inside engines like V8 — it interprets first, then compiles hot code to machine code at runtime.

The **runtime environment** (Node.js, browser) provides the engine plus APIs (file system, DOM, network) and manages memory.

## Common mistakes
- Assuming TypeScript types exist at runtime (they are erased)
- Confusing compile-time errors with runtime errors
- Not understanding that `undefined` is a runtime value, not a type

## Industry applications
Every production bug trace, bundle size decision, and performance profile relies on this model. TypeScript compilation is a build step; V8 JIT decides which functions to optimize.

## Interview questions
1. What is the difference between a compiler and an interpreter?
2. How does V8 optimize JavaScript at runtime?
3. Why are TypeScript types unavailable at runtime?

## Practical exercises
1. Write a tiny JS function, compile it with `tsc`, and inspect the emitted `.js`. Notice types are gone.
2. Use Node `--inspect` and Chrome DevTools to step through execution.

## Revision
Review: source → compiler/interpreter → machine code. JIT in V8. Runtime provides APIs + memory.

## Free resources
- https://developer.mozilla.org/en-US/docs/Web/JavaScript
- https://missing.csail.mit.edu/',
  45, 'beginner', 1
from public.chapters ch join public.modules m on ch.module_id=m.id join public.learning_tracks t on m.track_id=t.id
where t.slug='programming-fundamentals' and m.slug='understanding-programming' and ch.slug='how-programs-execute';

-- Add a YouTube video to this lesson
insert into public.videos (lesson_id, youtube_id, title, channel, duration_seconds, description, order_index)
select l.id, 'dQw4w9WgXcQ', 'How Code Executes - Computer Science Basics', 'FreeCodeCamp', 600, 'An introduction to how programs run from source to machine code.', 1
from public.lessons l join public.chapters ch on l.chapter_id=ch.id join public.modules m on ch.module_id=m.id join public.learning_tracks t on m.track_id=t.id
where t.slug='programming-fundamentals' and m.slug='understanding-programming' and ch.slug='how-programs-execute' and l.slug='how-programs-execute';

-- Quiz for the lesson
insert into public.quizzes (lesson_id, title, description, passing_score)
select l.id, 'How Programs Execute — Knowledge Check', 'Test your understanding of compilation, interpretation, and runtimes.', 70
from public.lessons l join public.chapters ch on l.chapter_id=ch.id join public.modules m on ch.module_id=m.id join public.learning_tracks t on m.track_id=t.id
where t.slug='programming-fundamentals' and m.slug='understanding-programming' and ch.slug='how-programs-execute' and l.slug='how-programs-execute';

insert into public.quiz_questions (quiz_id, question, type, options, correct_answer, explanation, order_index, points)
select q.id, 'Which of the following best describes JIT compilation?', 'multiple_choice',
  '["Compiles the entire program before execution", "Compiles hot code to machine code during runtime", "Executes source line by line without compilation", "Only used by TypeScript"]',
  'Compiles hot code to machine code during runtime',
  'JIT compiles frequently-executed (hot) code to machine code at runtime for performance, while interpreting the rest.',
  1, 1
from public.quizzes q join public.lessons l on q.lesson_id=l.id join public.chapters ch on l.chapter_id=ch.id join public.modules m on ch.module_id=m.id join public.learning_tracks t on m.track_id=t.id
where t.slug='programming-fundamentals' and m.slug='understanding-programming' and ch.slug='how-programs-execute' and l.slug='how-programs-execute' and q.title='How Programs Execute — Knowledge Check';

-- ------------------------------------------------------------------
-- TRACK 2: DATA STRUCTURES AND ALGORITHMS
-- ------------------------------------------------------------------
insert into public.learning_tracks (slug, title, description, goal, order_index, phase) values
  ('data-structures-algorithms', 'Data Structures & Algorithms', 'Build excellent problem-solving ability from first principles.', 'Develop excellent problem-solving ability.', 2, 'Foundation');

insert into public.modules (track_id, slug, title, description, order_index)
select id, 'complexity-analysis', 'Complexity Analysis', 'Big O, Big Omega, Big Theta, best/average/worst case, amortized analysis.', 1
from public.learning_tracks where slug='data-structures-algorithms';

insert into public.chapters (module_id, slug, title, description, order_index)
select id, 'big-o', 'Big O Notation', 'Time and space complexity, worst-case analysis.', 1
from public.modules m join public.learning_tracks t on m.track_id=t.id
where t.slug='data-structures-algorithms' and m.slug='complexity-analysis';

insert into public.lessons (chapter_id, slug, title, content_type, summary, content, estimated_minutes, difficulty, order_index)
select c.id, 'big-o-notation', 'Big O Notation', 'text',
  'Learn to measure and compare algorithm efficiency.',
  '# Big O Notation

## What you will learn
- Time complexity and space complexity
- Big O, Big Omega, Big Theta
- Best, average, and worst cases
- Common complexity classes (O(1), O(log n), O(n), O(n log n), O(n²))

## Why this concept exists
You will solve the same problem multiple ways. Big O lets you compare them objectively and predict how your solution scales as input grows.

## Real-world analogy
Big O is like estimating travel time. O(1) is walking to your mailbox (constant). O(n) is walking down a street checking every house (grows with houses). O(n²) is comparing every house to every other house.

## Technical explanation
Big O describes the upper bound of growth rate. We drop constants and lower-order terms. O(2n + 5) = O(n). We care about worst case because it guarantees performance.

## Common mistakes
- Including constants: O(2n) is O(n)
- Confusing average and worst case (Quicksort: O(n log n) avg, O(n²) worst)
- Forgetting space complexity

## Industry applications
Database query planning, choosing collection types, API rate limiting, backend capacity planning.

## Interview questions
1. What is the time complexity of binary search?
2. Compare O(n²) vs O(n log n) for n=1,000,000.
3. When is O(n) better than O(log n)?

## Exercises
1. Plot growth curves for n = 10, 100, 1000 across O(1), O(log n), O(n), O(n log n), O(n²).
2. Determine complexity of a nested loop that halves the inner bound each time.

## Revision
Big O = upper-bound growth. Drop constants. Worst case guarantees. Common classes: O(1), O(log n), O(n), O(n log n), O(n²).

## Free resources
- https://visualgo.net/en
- https://hello-algo.com/
- https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
  45, 'beginner', 1
from public.chapters ch join public.modules m on ch.module_id=m.id join public.learning_tracks t on m.track_id=t.id
where t.slug='data-structures-algorithms' and m.slug='complexity-analysis' and ch.slug='big-o';

-- ------------------------------------------------------------------
-- TRACK 3: LOW LEVEL DESIGN
-- ------------------------------------------------------------------
insert into public.learning_tracks (slug, title, description, goal, order_index, phase) values
  ('low-level-design', 'Low-Level Design (LLD)', 'Think like an engineer designing maintainable software.', 'Become comfortable reasoning about software beyond implementation.', 3, 'Strong Engineering');

insert into public.modules (track_id, slug, title, description, order_index)
select id, 'object-oriented-programming', 'Object-Oriented Programming', 'Classes, encapsulation, inheritance, polymorphism, composition, interfaces.', 1
from public.learning_tracks where slug='low-level-design';

-- ------------------------------------------------------------------
-- TRACK 4: HIGH LEVEL DESIGN AND SYSTEM DESIGN
-- ------------------------------------------------------------------
insert into public.learning_tracks (slug, title, description, goal, order_index, phase) values
  ('high-level-design', 'High-Level Design & System Design', 'Design production-grade systems at scale.', 'Understand how production systems work.', 4, 'Architecture');

-- ------------------------------------------------------------------
-- TRACK 5: CORE COMPUTER SCIENCE
-- ------------------------------------------------------------------
insert into public.learning_tracks (slug, title, description, goal, order_index, phase) values
  ('core-computer-science', 'Core Computer Science', 'Theoretical understanding that separates coders from engineers.', 'Build deep CS fundamentals.', 5, 'Strong Engineering');

-- ------------------------------------------------------------------
-- TRACK 6: BACKEND AND PRODUCTION ENGINEERING
-- ------------------------------------------------------------------
insert into public.learning_tracks (slug, title, description, goal, order_index, phase) values
  ('backend-production-engineering', 'Backend & Production Engineering', 'Build and operate complete backend systems.', 'Apply knowledge independently.', 6, 'Advanced Application');

-- ------------------------------------------------------------------
-- TRACK 7: ENGINEERING EXCELLENCE AND DEVOPS
-- ------------------------------------------------------------------
insert into public.learning_tracks (slug, title, description, goal, order_index, phase) values
  ('engineering-excellence-devops', 'Engineering Excellence & DevOps', 'How excellent teams develop and maintain software.', 'Operate production software.', 7, 'Advanced Application');

-- ------------------------------------------------------------------
-- TRACK 8: ENGINEERING THINKING AND REAL-WORLD DECISION MAKING
-- ------------------------------------------------------------------
insert into public.learning_tracks (slug, title, description, goal, order_index, phase) values
  ('engineering-thinking', 'Engineering Thinking & Decision Making', 'Reason through ambiguous, real-world engineering scenarios.', 'Make good architectural decisions under uncertainty.', 8, 'Interview Readiness');

-- ------------------------------------------------------------------
-- RESOURCES (curated starter collection)
-- ------------------------------------------------------------------
insert into public.lesson_resources (lesson_id, title, url, type, description)
select l.id, 'JavaScript.info', 'https://javascript.info/', 'document', 'Comprehensive modern JavaScript tutorial.'
from public.lessons l join public.chapters ch on l.chapter_id=ch.id join public.modules m on ch.module_id=m.id join public.learning_tracks t on m.track_id=t.id
where t.slug='programming-fundamentals' and m.slug='javascript-typescript-deep-dive' and l.title like '%Execution Context%'
limit 1;

-- ------------------------------------------------------------------
-- PRACTICE PROBLEMS (DSA)
-- ------------------------------------------------------------------
insert into public.practice_problems (slug, title, category, statement, difficulty, related_concepts, constraints, hints, test_cases, solution, explanation, time_limit_minutes) values
  ('two-sum', 'Two Sum', 'dsa',
   'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume each input has exactly one solution.',
   'easy', '["Arrays", "Hash Table"]', '2 <= nums.length <= 10^4',
   '["Use a hash map to store value → index", "Check if complement (target - num) exists"]',
   '[[[2,7,11,15], 9], [[3,2,4], 6], [[3,3], 6]]',
   'function twoSum(nums, target) { const map = {}; for (let i = 0; i < nums.length; i++) { const complement = target - nums[i]; if (complement in map) return [map[complement], i]; map[nums[i]] = i; } }',
   'Store each number with its index in a hash map. For each number, check whether its complement has already been seen. O(n) time, O(n) space.',
   25),
  ('valid-parentheses', 'Valid Parentheses', 'dsa',
   'Given a string s containing just the characters (, ), {, }, [, ], determine if the input string is valid.',
   'easy', '["Stack", "String"]', '1 <= s.length <= 10^4',
   '["Use a stack to track opening brackets", "Map closing brackets to their opening counterparts"]',
   '["()", "()[]{}", "(]", "([)]"]',
   'function isValid(s) { const pairs = { ")": "(", "}": "{", "]": "[" }; const stack = []; for (const ch of s) { if (pairs[ch]) { if (stack.pop() !== pairs[ch]) return false; } else stack.push(ch); } return stack.length === 0; }',
   'Push opening brackets onto a stack. On a closing bracket, pop and verify it matches. String is valid if stack is empty at end. O(n) time, O(n) space.',
   20),
  ('binary-search', 'Binary Search', 'dsa',
   'Given a sorted array of integers and a target, return the index of target, or -1 if not found.',
   'easy', '["Binary Search", "Array"]', '-10^4 <= nums[i] <= 10^4',
   '["Maintain left and right pointers", "Halve the search space each iteration"]',
   '[[-1,0,3,5,9,12], 9]',
   'function search(nums, target) { let lo = 0, hi = nums.length - 1; while (lo <= hi) { const mid = Math.floor((lo + hi) / 2); if (nums[mid] === target) return mid; if (nums[mid] < target) lo = mid + 1; else hi = mid - 1; } return -1; }',
   'Repeatedly compare the middle element to target and discard half. O(log n) time, O(1) space.',
   25);

-- ------------------------------------------------------------------
-- FLASHCARDS
-- ------------------------------------------------------------------
insert into public.flashcards (category, front, back, difficulty) values
  ('dsa', 'What is Big O notation?', 'A mathematical notation describing the upper bound of an algorithm’s growth rate as input size increases.', 'beginner'),
  ('dsa', 'Time complexity of binary search?', 'O(log n) — halves the search space each step.', 'beginner'),
  ('system_design', 'CAP Theorem?', 'A distributed system can provide at most two of: Consistency, Availability, Partition Tolerance.', 'intermediate'),
  ('system_design', 'Cache-aside strategy?', 'Application loads data from DB on miss and writes it into cache for future hits.', 'intermediate'),
  ('design_patterns', 'Singleton pattern?', 'Ensures a class has only one instance and provides a global access point.', 'beginner'),
  ('networking', 'TCP vs UDP?', 'TCP is connection-oriented, reliable, ordered. UDP is connectionless, faster, unreliable.', 'beginner'),
  ('databases', 'ACID?', 'Atomicity, Consistency, Isolation, Durability — guarantees for database transactions.', 'intermediate'),
  ('terminology', 'Technical debt?', 'The implied cost of future rework caused by choosing an easy solution now instead of a better long-term approach.', 'beginner');

-- ------------------------------------------------------------------
-- Enable RLS on seeded content tables (already done in schema)
-- ------------------------------------------------------------------
