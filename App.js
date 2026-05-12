import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  Pressable,
  View,
} from 'react-native';

const courses = [
  {
    id: 'frontend',
    label: 'Frontend',
    title: 'Frontend From Scratch',
    subtitle: 'HTML, CSS, JavaScript, React, and interface thinking.',
    accent: '#13A89E',
    shadow: '#D5F3EF',
    checkpoints: [
      {
        id: 'html-structure',
        title: 'Structure a Page',
        skill: 'HTML foundations',
        duration: '8 min',
        xp: 60,
        lesson:
          'HTML gives content meaning. A good page starts with headings, sections, links, lists, forms, and images that screen readers and search engines can understand.',
        concepts: ['Semantic tags', 'Document flow', 'Accessible labels'],
        drill:
          'Sketch a profile page using header, main, section, article, and footer before writing any style.',
        quiz: {
          question: 'Which element best wraps the main unique content of a page?',
          options: ['<div>', '<main>', '<span>', '<aside>'],
          answer: 1,
          explanation:
            '<main> identifies the primary content that appears once on a page.',
        },
      },
      {
        id: 'css-layout',
        title: 'Make Layouts Work',
        skill: 'CSS layout',
        duration: '10 min',
        xp: 70,
        lesson:
          'CSS turns structure into an interface. Flexbox is strongest for one-dimensional alignment, while Grid is strongest for rows and columns working together.',
        concepts: ['Flexbox', 'Grid', 'Spacing systems'],
        drill:
          'Build a two-column dashboard that collapses into a single column on small screens.',
        quiz: {
          question: 'What is CSS Grid especially good at?',
          options: [
            'Animating button text',
            'Two-dimensional page layout',
            'Fetching API data',
            'Creating database tables',
          ],
          answer: 1,
          explanation:
            'Grid handles columns and rows together, making it ideal for full page and card layouts.',
        },
      },
      {
        id: 'javascript-state',
        title: 'Think in State',
        skill: 'JavaScript logic',
        duration: '12 min',
        xp: 80,
        lesson:
          'Interactive apps change over time. State is the current truth of the interface, and events describe what the user did to change that truth.',
        concepts: ['Variables', 'Events', 'Array methods'],
        drill:
          'Create a todo filter that can show all, active, or completed tasks from the same array.',
        quiz: {
          question: 'Which array method returns a new array with only matching items?',
          options: ['map', 'filter', 'reduce', 'push'],
          answer: 1,
          explanation:
            'filter keeps items that pass a condition and returns a new array.',
        },
      },
      {
        id: 'react-components',
        title: 'Compose React UI',
        skill: 'React components',
        duration: '14 min',
        xp: 90,
        lesson:
          'React apps are made from small components. Data flows into components through props, while state handles local changes that affect rendering.',
        concepts: ['Props', 'State', 'Conditional rendering'],
        drill:
          'Extract a reusable CourseCard component that accepts title, progress, and action props.',
        quiz: {
          question: 'What should you use to pass data from a parent component to a child?',
          options: ['Props', 'setTimeout', 'CSS classes', 'HTTP headers'],
          answer: 0,
          explanation:
            'Props are the normal way to pass data into a child component.',
        },
      },
      {
        id: 'frontend-quality',
        title: 'Ship Usable Interfaces',
        skill: 'Frontend quality',
        duration: '15 min',
        xp: 100,
        lesson:
          'A frontend is not finished when it looks good once. It should handle loading, empty states, errors, keyboard access, and small screens.',
        concepts: ['Responsive UI', 'Error states', 'Usability checks'],
        drill:
          'Add loading, empty, and error views to a product list screen.',
        quiz: {
          question: 'Which state should a production data screen handle?',
          options: [
            'Only the happy path',
            'Loading, empty, error, and success',
            'Only desktop screens',
            'Only logged-out users',
          ],
          answer: 1,
          explanation:
            'Reliable screens account for each state users can realistically encounter.',
        },
      },
    ],
    projects: [
      {
        title: 'Portfolio Builder',
        brief:
          'Create a responsive portfolio with project filtering, contact form validation, and a polished mobile layout.',
        stack: ['React', 'CSS Grid', 'Form validation'],
        deliverables: ['Home and projects screens', 'Reusable card system', 'Accessible contact form'],
      },
      {
        title: 'Recipe Discovery App',
        brief:
          'Build a recipe browser with search, saved recipes, nutrition badges, and empty states.',
        stack: ['React', 'API rendering', 'Local state'],
        deliverables: ['Search flow', 'Saved list', 'Responsive recipe detail'],
      },
      {
        title: 'Productivity Kanban',
        brief:
          'Make a task board with draggable-style columns, priority labels, due dates, and progress summaries.',
        stack: ['React', 'State management', 'Responsive layout'],
        deliverables: ['Board screen', 'Task editor', 'Progress dashboard'],
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    title: 'Backend From Scratch',
    subtitle: 'APIs, databases, auth, deployment, and production habits.',
    accent: '#E45A3C',
    shadow: '#FFE4DD',
    checkpoints: [
      {
        id: 'server-basics',
        title: 'Understand Servers',
        skill: 'Web server basics',
        duration: '9 min',
        xp: 60,
        lesson:
          'A backend receives requests, runs business logic, talks to storage, and sends responses. Routes connect URLs and HTTP methods to code.',
        concepts: ['HTTP methods', 'Routes', 'Status codes'],
        drill:
          'Design three routes for a notes API: list notes, create a note, and update a note.',
        quiz: {
          question: 'Which HTTP method is commonly used to create a new resource?',
          options: ['GET', 'POST', 'HEAD', 'OPTIONS'],
          answer: 1,
          explanation:
            'POST is commonly used when a client asks the server to create something new.',
        },
      },
      {
        id: 'api-design',
        title: 'Design Clean APIs',
        skill: 'REST thinking',
        duration: '11 min',
        xp: 70,
        lesson:
          'A clean API uses predictable resource names, clear request bodies, useful status codes, and consistent error shapes.',
        concepts: ['Resources', 'Validation', 'Error responses'],
        drill:
          'Write a JSON error format with message, field, and code properties.',
        quiz: {
          question: 'What does a 404 response usually mean?',
          options: [
            'The request succeeded',
            'The user is not authenticated',
            'The resource was not found',
            'The server accepted a file upload',
          ],
          answer: 2,
          explanation:
            '404 means the server could not find the requested resource.',
        },
      },
      {
        id: 'database-modeling',
        title: 'Model Data',
        skill: 'Database fundamentals',
        duration: '13 min',
        xp: 80,
        lesson:
          'Databases store the durable truth of an app. Good schema design starts with entities, relationships, constraints, and the queries the product needs.',
        concepts: ['Tables', 'Relationships', 'Indexes'],
        drill:
          'Model users, courses, checkpoints, and quiz attempts for this learning app.',
        quiz: {
          question: 'What does an index usually improve?',
          options: [
            'Query lookup speed',
            'Button color',
            'Password length',
            'Image compression',
          ],
          answer: 0,
          explanation:
            'Indexes help databases find matching rows faster for common queries.',
        },
      },
      {
        id: 'auth-security',
        title: 'Protect Accounts',
        skill: 'Authentication',
        duration: '15 min',
        xp: 90,
        lesson:
          'Authentication proves who a user is. Authorization decides what that user can do. Secure systems hash passwords and validate permissions on the server.',
        concepts: ['Password hashing', 'Sessions', 'Authorization'],
        drill:
          'List the checks required before allowing a user to edit a project they own.',
        quiz: {
          question: 'Where should permission checks happen?',
          options: [
            'Only in the button text',
            'Only in frontend CSS',
            'On the server before protected actions',
            'Only in the app icon',
          ],
          answer: 2,
          explanation:
            'Frontend checks help UX, but protected actions must be enforced by the backend.',
        },
      },
      {
        id: 'deploy-observe',
        title: 'Deploy and Observe',
        skill: 'Production backend',
        duration: '16 min',
        xp: 100,
        lesson:
          'Shipping backend code means handling configuration, logs, monitoring, migrations, and rollback plans. Production work is mostly about reliability.',
        concepts: ['Environment variables', 'Logs', 'Health checks'],
        drill:
          'Define a health-check route and three logs you would want during checkout failures.',
        quiz: {
          question: 'What should environment variables usually store?',
          options: [
            'Runtime configuration and secrets',
            'Every UI color',
            'Only public marketing copy',
            'Random test answers',
          ],
          answer: 0,
          explanation:
            'Environment variables are commonly used for deployment-specific config and secrets.',
        },
      },
    ],
    projects: [
      {
        title: 'Learning API',
        brief:
          'Build an API for courses, checkpoints, quiz attempts, XP, and achievements.',
        stack: ['Node.js', 'Express', 'PostgreSQL'],
        deliverables: ['REST routes', 'Database schema', 'Quiz attempt validation'],
      },
      {
        title: 'Team Notes Service',
        brief:
          'Create a secure notes backend with workspaces, permissions, search, and audit logs.',
        stack: ['Node.js', 'Auth', 'SQL indexes'],
        deliverables: ['Workspace model', 'Role checks', 'Search endpoint'],
      },
      {
        title: 'Issue Tracker Backend',
        brief:
          'Build a production-style issue API with comments, labels, status transitions, and health checks.',
        stack: ['Express', 'Database relations', 'Deployment config'],
        deliverables: ['Issue routes', 'Comment routes', 'Health endpoint'],
      },
    ],
  },
];

const tabs = [
  { id: 'home', label: 'Home', icon: 'H' },
  { id: 'learn', label: 'Learn', icon: 'L' },
  { id: 'projects', label: 'Projects', icon: 'P' },
  { id: 'badges', label: 'Badges', icon: 'B' },
];

const initialProgress = {
  completed: {},
  answers: {},
  projects: {},
  xp: 0,
  quizStreak: 0,
  longestQuizStreak: 0,
  wrongAnswers: 0,
  dailyGoal: 220,
};

const achievementRules = [
  {
    id: 'first-step',
    title: 'First Checkpoint',
    description: 'Complete any checkpoint.',
    color: '#13A89E',
    isUnlocked: (stats) => stats.completedCount >= 1,
  },
  {
    id: 'frontend-starter',
    title: 'Frontend Starter',
    description: 'Complete three frontend checkpoints.',
    color: '#F3B23C',
    isUnlocked: (stats) => stats.frontendCompleted >= 3,
  },
  {
    id: 'backend-starter',
    title: 'Backend Starter',
    description: 'Complete three backend checkpoints.',
    color: '#E45A3C',
    isUnlocked: (stats) => stats.backendCompleted >= 3,
  },
  {
    id: 'focused-run',
    title: 'Focused Run',
    description: 'Answer three checkpoint questions correctly in a row.',
    color: '#6C63FF',
    isUnlocked: (stats) => stats.longestQuizStreak >= 3,
  },
  {
    id: 'course-finisher',
    title: 'Course Finisher',
    description: 'Finish either course from start to finish.',
    color: '#283845',
    isUnlocked: (stats) => stats.completedCourses >= 1,
  },
  {
    id: 'project-builder',
    title: 'Project Builder',
    description: 'Generate a real world capstone project.',
    color: '#2D9CDB',
    isUnlocked: (stats) => stats.projectCount >= 1,
  },
  {
    id: 'full-stack',
    title: 'Full Stack Path',
    description: 'Complete both frontend and backend courses.',
    color: '#8A4F7D',
    isUnlocked: (stats) => stats.completedCourses === courses.length,
  },
];

function checkpointKey(courseId, checkpointId) {
  return `${courseId}:${checkpointId}`;
}

function getCompletedForCourse(progress, course) {
  return course.checkpoints.filter((checkpoint) =>
    progress.completed[checkpointKey(course.id, checkpoint.id)]
  ).length;
}

function getCourseProgress(progress, course) {
  return getCompletedForCourse(progress, course) / course.checkpoints.length;
}

function getStats(progress) {
  const frontendCourse = courses.find((course) => course.id === 'frontend');
  const backendCourse = courses.find((course) => course.id === 'backend');
  const frontendCompleted = getCompletedForCourse(progress, frontendCourse);
  const backendCompleted = getCompletedForCourse(progress, backendCourse);
  const completedCount = frontendCompleted + backendCompleted;
  const completedCourses = courses.filter(
    (course) => getCompletedForCourse(progress, course) === course.checkpoints.length
  ).length;

  return {
    completedCount,
    completedCourses,
    frontendCompleted,
    backendCompleted,
    projectCount: Object.keys(progress.projects).length,
    longestQuizStreak: progress.longestQuizStreak,
    totalCheckpoints: courses.reduce((sum, course) => sum + course.checkpoints.length, 0),
  };
}

function formatPercent(value) {
  return `${Math.round(value * 100)}%`;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCourseId, setSelectedCourseId] = useState('frontend');
  const [activeLesson, setActiveLesson] = useState(null);
  const [progress, setProgress] = useState(initialProgress);

  const selectedCourse = courses.find((course) => course.id === selectedCourseId);
  const stats = useMemo(() => getStats(progress), [progress]);
  const unlockedAchievements = achievementRules.filter((achievement) =>
    achievement.isUnlocked(stats)
  );
  const activeCourseProgress = getCourseProgress(progress, selectedCourse);

  function openCourse(courseId) {
    setSelectedCourseId(courseId);
    setActiveLesson(null);
    setActiveTab('learn');
  }

  function openCheckpoint(courseId, checkpointId) {
    setSelectedCourseId(courseId);
    setActiveLesson({ courseId, checkpointId });
    setActiveTab('learn');
  }

  function handleAnswer(course, checkpoint, answerIndex) {
    const key = checkpointKey(course.id, checkpoint.id);
    const isCorrect = checkpoint.quiz.answer === answerIndex;

    setProgress((current) => {
      const wasComplete = Boolean(current.completed[key]);
      const nextStreak = isCorrect ? current.quizStreak + 1 : 0;

      return {
        ...current,
        completed: {
          ...current.completed,
          ...(isCorrect ? { [key]: true } : {}),
        },
        answers: {
          ...current.answers,
          [key]: answerIndex,
        },
        xp: current.xp + (isCorrect && !wasComplete ? checkpoint.xp : 0),
        quizStreak: nextStreak,
        longestQuizStreak: Math.max(current.longestQuizStreak, nextStreak),
        wrongAnswers: current.wrongAnswers + (isCorrect ? 0 : 1),
      };
    });
  }

  function generateProject(course) {
    setProgress((current) => {
      const project =
        course.projects[Math.floor(Math.random() * course.projects.length)];

      return {
        ...current,
        projects: {
          ...current.projects,
          [course.id]: {
            ...project,
            courseId: course.id,
            generatedAt: new Date().toLocaleDateString(),
          },
        },
      };
    });
    setActiveTab('projects');
  }

  if (activeLesson) {
    const lessonCourse = courses.find((course) => course.id === activeLesson.courseId);
    const checkpoint = lessonCourse.checkpoints.find(
      (item) => item.id === activeLesson.checkpointId
    );

    return (
      <AppShell
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveLesson(null);
          setActiveTab(tab);
        }}
        stats={stats}
        progress={progress}
      >
        <LessonScreen
          course={lessonCourse}
          checkpoint={checkpoint}
          progress={progress}
          onBack={() => setActiveLesson(null)}
          onAnswer={handleAnswer}
          onGenerateProject={generateProject}
        />
      </AppShell>
    );
  }

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab} stats={stats} progress={progress}>
      {activeTab === 'home' && (
        <HomeScreen
          progress={progress}
          stats={stats}
          unlockedAchievements={unlockedAchievements}
          onOpenCourse={openCourse}
          onOpenCheckpoint={openCheckpoint}
        />
      )}

      {activeTab === 'learn' && (
        <LearnScreen
          selectedCourse={selectedCourse}
          selectedCourseId={selectedCourseId}
          activeCourseProgress={activeCourseProgress}
          progress={progress}
          onSelectCourse={setSelectedCourseId}
          onOpenCheckpoint={openCheckpoint}
          onGenerateProject={generateProject}
        />
      )}

      {activeTab === 'projects' && (
        <ProjectsScreen progress={progress} onOpenCourse={openCourse} onGenerateProject={generateProject} />
      )}

      {activeTab === 'badges' && (
        <BadgesScreen
          achievements={achievementRules}
          unlockedAchievements={unlockedAchievements}
          stats={stats}
          progress={progress}
        />
      )}
    </AppShell>
  );
}

function AppShell({ children, activeTab, onTabChange, stats, progress }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.app}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.brand}>StackSprint</Text>
            <Text style={styles.brandSub}>Full-stack learning lab</Text>
          </View>
          <View style={styles.topStats}>
            <StatPill label="XP" value={progress.xp} />
            <StatPill label="Done" value={`${stats.completedCount}/${stats.totalCheckpoints}`} />
          </View>
        </View>
        <View style={styles.content}>{children}</View>
        <View style={styles.tabBar}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <Pressable
                key={tab.id}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
                style={[styles.tabButton, isActive && styles.tabButtonActive]}
                onPress={() => onTabChange(tab.id)}
              >
                <View style={[styles.tabIcon, isActive && styles.tabIconActive]}>
                  <Text style={[styles.tabIconText, isActive && styles.tabIconTextActive]}>
                    {tab.icon}
                  </Text>
                </View>
                <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>{tab.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

function HomeScreen({ progress, stats, unlockedAchievements, onOpenCourse, onOpenCheckpoint }) {
  const nextCheckpoint = useMemo(() => {
    for (const course of courses) {
      const checkpoint = course.checkpoints.find(
        (item) => !progress.completed[checkpointKey(course.id, item.id)]
      );
      if (checkpoint) {
        return { course, checkpoint };
      }
    }
    return null;
  }, [progress]);

  const dailyProgress = Math.min(progress.xp / progress.dailyGoal, 1);

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <View style={styles.heroPanel}>
        <View style={styles.heroCopy}>
          <Text style={styles.kicker}>Today</Text>
          <Text style={styles.heroTitle}>Build a full-stack habit one checkpoint at a time.</Text>
          <Text style={styles.heroText}>
            Complete lessons, answer checkpoint questions, collect XP, and unlock a real project when a course is done.
          </Text>
        </View>
        <View style={styles.goalBox}>
          <Text style={styles.goalValue}>{formatPercent(dailyProgress)}</Text>
          <Text style={styles.goalLabel}>Daily goal</Text>
        </View>
      </View>

      {nextCheckpoint && (
        <View style={styles.continuePanel}>
          <View>
            <Text style={styles.sectionEyebrow}>Continue</Text>
            <Text style={styles.continueTitle}>{nextCheckpoint.checkpoint.title}</Text>
            <Text style={styles.mutedText}>
              {nextCheckpoint.course.label} checkpoint - {nextCheckpoint.checkpoint.duration}
            </Text>
          </View>
          <PrimaryButton
            label="Start"
            icon=">"
            onPress={() =>
              onOpenCheckpoint(nextCheckpoint.course.id, nextCheckpoint.checkpoint.id)
            }
          />
        </View>
      )}

      <View style={styles.statsGrid}>
        <MetricCard label="XP earned" value={progress.xp} tone="#13A89E" />
        <MetricCard label="Quiz streak" value={progress.quizStreak} tone="#E45A3C" />
        <MetricCard label="Badges" value={unlockedAchievements.length} tone="#F3B23C" />
      </View>

      <SectionHeader title="Courses" action="View all" onPress={() => onOpenCourse('frontend')} />
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} progress={progress} onPress={() => onOpenCourse(course.id)} />
      ))}
    </ScrollView>
  );
}

function LearnScreen({
  selectedCourse,
  selectedCourseId,
  activeCourseProgress,
  progress,
  onSelectCourse,
  onOpenCheckpoint,
  onGenerateProject,
}) {
  const completedCount = getCompletedForCourse(progress, selectedCourse);
  const isCourseDone = completedCount === selectedCourse.checkpoints.length;

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <View style={styles.segmentRow}>
        {courses.map((course) => (
          <Pressable
            key={course.id}
            style={[
              styles.segment,
              selectedCourseId === course.id && { backgroundColor: course.accent, borderColor: course.accent },
            ]}
            onPress={() => onSelectCourse(course.id)}
          >
            <Text
              style={[
                styles.segmentText,
                selectedCourseId === course.id && styles.segmentTextActive,
              ]}
            >
              {course.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={[styles.courseHeader, { backgroundColor: selectedCourse.shadow }]}>
        <Text style={[styles.courseLabel, { color: selectedCourse.accent }]}>
          {completedCount}/{selectedCourse.checkpoints.length} checkpoints
        </Text>
        <Text style={styles.courseHeaderTitle}>{selectedCourse.title}</Text>
        <Text style={styles.courseHeaderText}>{selectedCourse.subtitle}</Text>
        <ProgressBar progress={activeCourseProgress} color={selectedCourse.accent} />
      </View>

      {selectedCourse.checkpoints.map((checkpoint, index) => {
        const key = checkpointKey(selectedCourse.id, checkpoint.id);
        const isComplete = Boolean(progress.completed[key]);
        const isLocked =
          index > 0 &&
          !progress.completed[
            checkpointKey(selectedCourse.id, selectedCourse.checkpoints[index - 1].id)
          ];

        return (
          <CheckpointCard
            key={checkpoint.id}
            index={index}
            course={selectedCourse}
            checkpoint={checkpoint}
            isComplete={isComplete}
            isLocked={isLocked}
            onPress={() => onOpenCheckpoint(selectedCourse.id, checkpoint.id)}
          />
        );
      })}

      {isCourseDone && (
        <CapstonePanel
          course={selectedCourse}
          project={progress.projects[selectedCourse.id]}
          onGenerate={() => onGenerateProject(selectedCourse)}
        />
      )}
    </ScrollView>
  );
}

function LessonScreen({ course, checkpoint, progress, onBack, onAnswer, onGenerateProject }) {
  const key = checkpointKey(course.id, checkpoint.id);
  const selectedAnswer = progress.answers[key];
  const isComplete = Boolean(progress.completed[key]);
  const isCorrect = selectedAnswer === checkpoint.quiz.answer;
  const completedCount = getCompletedForCourse(progress, course);
  const courseIsDone = completedCount === course.checkpoints.length;

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <Pressable style={styles.backButton} onPress={onBack}>
        <Text style={styles.backIcon}>{"<"}</Text>
        <Text style={styles.backText}>Back to path</Text>
      </Pressable>

      <View style={[styles.lessonHeader, { borderColor: course.accent }]}>
        <Text style={[styles.courseLabel, { color: course.accent }]}>{course.label}</Text>
        <Text style={styles.lessonTitle}>{checkpoint.title}</Text>
        <Text style={styles.lessonMeta}>{checkpoint.skill} - {checkpoint.duration} - {checkpoint.xp} XP</Text>
      </View>

      <View style={styles.lessonCard}>
        <Text style={styles.cardTitle}>Lesson</Text>
        <Text style={styles.lessonBody}>{checkpoint.lesson}</Text>
      </View>

      <View style={styles.lessonCard}>
        <Text style={styles.cardTitle}>Checkpoint Concepts</Text>
        {checkpoint.concepts.map((concept) => (
          <View style={styles.conceptRow} key={concept}>
            <View style={[styles.dot, { backgroundColor: course.accent }]} />
            <Text style={styles.conceptText}>{concept}</Text>
          </View>
        ))}
      </View>

      <View style={styles.lessonCard}>
        <Text style={styles.cardTitle}>Practice Drill</Text>
        <Text style={styles.lessonBody}>{checkpoint.drill}</Text>
      </View>

      <View style={styles.quizCard}>
        <Text style={styles.quizLabel}>Checkpoint Question</Text>
        <Text style={styles.quizQuestion}>{checkpoint.quiz.question}</Text>
        {checkpoint.quiz.options.map((option, index) => (
          <Pressable
            key={option}
            style={[
              styles.optionButton,
              selectedAnswer === index && styles.optionSelected,
              selectedAnswer === index && isCorrect && styles.optionCorrect,
              selectedAnswer === index && !isCorrect && styles.optionWrong,
            ]}
            onPress={() => onAnswer(course, checkpoint, index)}
          >
            <Text style={styles.optionIndex}>{String.fromCharCode(65 + index)}</Text>
            <Text style={styles.optionText}>{option}</Text>
          </Pressable>
        ))}

        {selectedAnswer !== undefined && (
          <View style={[styles.feedbackBox, isCorrect ? styles.feedbackGood : styles.feedbackBad]}>
            <Text style={styles.feedbackTitle}>{isCorrect ? 'Correct' : 'Try again'}</Text>
            <Text style={styles.feedbackText}>{checkpoint.quiz.explanation}</Text>
          </View>
        )}
      </View>

      {isComplete && (
        <View style={styles.completePanel}>
          <Text style={styles.completeTitle}>Checkpoint complete</Text>
          <Text style={styles.completeText}>
            {courseIsDone
              ? 'Course complete. Generate a random real world project to prove the skill.'
              : 'The next checkpoint is unlocked.'}
          </Text>
          {courseIsDone && (
            <PrimaryButton label="Generate project" icon="P" onPress={() => onGenerateProject(course)} />
          )}
        </View>
      )}
    </ScrollView>
  );
}

function ProjectsScreen({ progress, onOpenCourse, onGenerateProject }) {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.screenTitle}>Real World Projects</Text>
      <Text style={styles.screenIntro}>
        Finish a course to unlock a randomized capstone brief with stack guidance and deliverables.
      </Text>

      {courses.map((course) => {
        const completedCount = getCompletedForCourse(progress, course);
        const isDone = completedCount === course.checkpoints.length;
        const project = progress.projects[course.id];

        return (
          <View style={styles.projectShell} key={course.id}>
            <View style={styles.projectHeader}>
              <View>
                <Text style={[styles.courseLabel, { color: course.accent }]}>{course.label}</Text>
                <Text style={styles.projectCourseTitle}>{course.title}</Text>
              </View>
              <Text style={styles.projectStatus}>
                {isDone ? 'Unlocked' : `${completedCount}/${course.checkpoints.length}`}
              </Text>
            </View>

            {project ? (
              <ProjectCard project={project} course={course} />
            ) : (
              <View style={styles.lockedProject}>
                <Text style={styles.lockedTitle}>
                  {isDone ? 'Ready for a capstone' : 'Project locked'}
                </Text>
                <Text style={styles.lockedText}>
                  {isDone
                    ? 'Generate a random real world brief for this course.'
                    : 'Complete every checkpoint and quiz question to unlock this course project.'}
                </Text>
                <PrimaryButton
                  label={isDone ? 'Generate' : 'Learn'}
                  icon={isDone ? 'P' : 'L'}
                  onPress={() => (isDone ? onGenerateProject(course) : onOpenCourse(course.id))}
                />
              </View>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

function BadgesScreen({ achievements, unlockedAchievements, stats, progress }) {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.screenTitle}>Achievements</Text>
      <Text style={styles.screenIntro}>
        Badge progress is driven by checkpoint completion, quiz streaks, XP, and generated projects.
      </Text>

      <View style={styles.badgeSummary}>
        <MetricCard label="Unlocked" value={`${unlockedAchievements.length}/${achievements.length}`} tone="#6C63FF" />
        <MetricCard label="Longest streak" value={stats.longestQuizStreak} tone="#E45A3C" />
        <MetricCard label="Misses" value={progress.wrongAnswers} tone="#8A4F7D" />
      </View>

      {achievements.map((achievement) => {
        const isUnlocked = unlockedAchievements.some((item) => item.id === achievement.id);
        return (
          <AchievementBadge key={achievement.id} achievement={achievement} isUnlocked={isUnlocked} />
        );
      })}
    </ScrollView>
  );
}

function CourseCard({ course, progress, onPress }) {
  const progressValue = getCourseProgress(progress, course);
  const completedCount = getCompletedForCourse(progress, course);

  return (
    <Pressable style={styles.courseCard} onPress={onPress}>
      <View style={[styles.courseIcon, { backgroundColor: course.shadow }]}>
        <Text style={[styles.courseIconText, { color: course.accent }]}>{course.label.charAt(0)}</Text>
      </View>
      <View style={styles.courseCardBody}>
        <View style={styles.courseTitleRow}>
          <Text style={styles.courseCardTitle}>{course.title}</Text>
          <Text style={styles.coursePercent}>{formatPercent(progressValue)}</Text>
        </View>
        <Text style={styles.courseCardText}>{course.subtitle}</Text>
        <ProgressBar progress={progressValue} color={course.accent} />
        <Text style={styles.courseFootnote}>
          {completedCount}/{course.checkpoints.length} checkpoints complete
        </Text>
      </View>
    </Pressable>
  );
}

function CheckpointCard({ index, course, checkpoint, isComplete, isLocked, onPress }) {
  return (
    <Pressable
      style={[styles.checkpointCard, isLocked && styles.checkpointLocked]}
      disabled={isLocked}
      onPress={onPress}
    >
      <View style={[styles.checkpointStep, isComplete && { backgroundColor: course.accent }]}>
        <Text style={[styles.checkpointStepText, isComplete && styles.checkpointStepTextComplete]}>
          {isComplete ? 'OK' : index + 1}
        </Text>
      </View>
      <View style={styles.checkpointBody}>
        <Text style={styles.checkpointTitle}>{checkpoint.title}</Text>
        <Text style={styles.checkpointMeta}>
          {checkpoint.skill} - {checkpoint.duration} - {checkpoint.xp} XP
        </Text>
      </View>
      <Text style={styles.checkpointAction}>{isLocked ? 'Locked' : isComplete ? 'Review' : 'Start'}</Text>
    </Pressable>
  );
}

function CapstonePanel({ course, project, onGenerate }) {
  return (
    <View style={styles.capstonePanel}>
      <Text style={styles.capstoneTitle}>Course capstone unlocked</Text>
      <Text style={styles.capstoneText}>
        {project
          ? `${project.title} is assigned as your real world project.`
          : 'Generate a random real world project brief for this path.'}
      </Text>
      <PrimaryButton label={project ? 'Reroll project' : 'Generate project'} icon="P" onPress={onGenerate} />
    </View>
  );
}

function ProjectCard({ project, course }) {
  return (
    <View style={styles.projectCard}>
      <Text style={[styles.courseLabel, { color: course.accent }]}>Generated {project.generatedAt}</Text>
      <Text style={styles.projectTitle}>{project.title}</Text>
      <Text style={styles.projectBrief}>{project.brief}</Text>
      <Text style={styles.projectSubhead}>Stack</Text>
      <View style={styles.chipRow}>
        {project.stack.map((item) => (
          <Text key={item} style={styles.chip}>{item}</Text>
        ))}
      </View>
      <Text style={styles.projectSubhead}>Deliverables</Text>
      {project.deliverables.map((item) => (
        <View style={styles.conceptRow} key={item}>
          <View style={[styles.dot, { backgroundColor: course.accent }]} />
          <Text style={styles.conceptText}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

function AchievementBadge({ achievement, isUnlocked }) {
  return (
    <View style={[styles.achievementCard, !isUnlocked && styles.achievementLocked]}>
      <View style={[styles.achievementMark, { backgroundColor: isUnlocked ? achievement.color : '#D7DCE2' }]}>
        <Text style={styles.achievementMarkText}>{isUnlocked ? 'OK' : '-'}</Text>
      </View>
      <View style={styles.achievementBody}>
        <Text style={styles.achievementTitle}>{achievement.title}</Text>
        <Text style={styles.achievementText}>{achievement.description}</Text>
      </View>
      <Text style={styles.achievementState}>{isUnlocked ? 'Earned' : 'Locked'}</Text>
    </View>
  );
}

function ProgressBar({ progress, color }) {
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: `${Math.min(progress * 100, 100)}%`, backgroundColor: color }]} />
    </View>
  );
}

function SectionHeader({ title, action, onPress }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Pressable onPress={onPress}>
        <Text style={styles.sectionAction}>{action}</Text>
      </Pressable>
    </View>
  );
}

function StatPill({ label, value }) {
  return (
    <View style={styles.statPill}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function MetricCard({ label, value, tone }) {
  return (
    <View style={styles.metricCard}>
      <View style={[styles.metricLine, { backgroundColor: tone }]} />
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

function PrimaryButton({ label, icon, onPress }) {
  return (
    <Pressable style={styles.primaryButton} onPress={onPress}>
      <Text style={styles.primaryIcon}>{icon}</Text>
      <Text style={styles.primaryLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F6F0',
  },
  app: {
    flex: 1,
    backgroundColor: '#F7F6F0',
  },
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2933',
  },
  brandSub: {
    marginTop: 2,
    color: '#68727D',
    fontSize: 12,
    fontWeight: '600',
  },
  topStats: {
    flexDirection: 'row',
    gap: 8,
  },
  statPill: {
    minWidth: 58,
    paddingVertical: 7,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E3E0D8',
    alignItems: 'center',
  },
  statValue: {
    color: '#1F2933',
    fontWeight: '800',
    fontSize: 13,
  },
  statLabel: {
    marginTop: 1,
    color: '#68727D',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 106,
  },
  heroPanel: {
    backgroundColor: '#1F2933',
    borderRadius: 8,
    padding: 18,
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  heroCopy: {
    flex: 1,
  },
  kicker: {
    color: '#F3B23C',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  heroTitle: {
    marginTop: 6,
    color: '#FFFFFF',
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '800',
  },
  heroText: {
    marginTop: 8,
    color: '#D8DEE4',
    fontSize: 13,
    lineHeight: 19,
  },
  goalBox: {
    width: 88,
    height: 88,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalValue: {
    color: '#13A89E',
    fontSize: 24,
    fontWeight: '900',
  },
  goalLabel: {
    marginTop: 2,
    color: '#68727D',
    fontSize: 11,
    fontWeight: '700',
  },
  continuePanel: {
    marginTop: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E3E0D8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  sectionEyebrow: {
    color: '#E45A3C',
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  continueTitle: {
    marginTop: 3,
    color: '#1F2933',
    fontSize: 18,
    fontWeight: '800',
  },
  mutedText: {
    marginTop: 3,
    color: '#68727D',
    fontSize: 12,
    lineHeight: 17,
  },
  statsGrid: {
    marginTop: 14,
    flexDirection: 'row',
    gap: 10,
  },
  metricCard: {
    flex: 1,
    minHeight: 92,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E3E0D8',
    padding: 12,
  },
  metricLine: {
    height: 4,
    width: 34,
    borderRadius: 4,
  },
  metricValue: {
    marginTop: 11,
    color: '#1F2933',
    fontSize: 22,
    fontWeight: '900',
  },
  metricLabel: {
    color: '#68727D',
    fontSize: 11,
    fontWeight: '700',
  },
  sectionHeader: {
    marginTop: 22,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: '#1F2933',
    fontSize: 19,
    fontWeight: '900',
  },
  sectionAction: {
    color: '#13A89E',
    fontWeight: '800',
    fontSize: 13,
  },
  courseCard: {
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E3E0D8',
    flexDirection: 'row',
    gap: 12,
  },
  courseIcon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseIconText: {
    fontSize: 22,
    fontWeight: '900',
  },
  courseCardBody: {
    flex: 1,
  },
  courseTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  courseCardTitle: {
    flex: 1,
    color: '#1F2933',
    fontSize: 16,
    fontWeight: '900',
  },
  coursePercent: {
    color: '#68727D',
    fontWeight: '900',
  },
  courseCardText: {
    marginTop: 4,
    color: '#68727D',
    fontSize: 12,
    lineHeight: 17,
  },
  progressTrack: {
    height: 7,
    marginTop: 10,
    backgroundColor: '#EBE8DF',
    borderRadius: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 8,
  },
  courseFootnote: {
    marginTop: 7,
    color: '#68727D',
    fontSize: 11,
    fontWeight: '700',
  },
  segmentRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  segment: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3E0D8',
    alignItems: 'center',
  },
  segmentText: {
    color: '#68727D',
    fontWeight: '900',
  },
  segmentTextActive: {
    color: '#FFFFFF',
  },
  courseHeader: {
    borderRadius: 8,
    padding: 18,
    marginBottom: 14,
  },
  courseLabel: {
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  courseHeaderTitle: {
    marginTop: 5,
    color: '#1F2933',
    fontSize: 24,
    fontWeight: '900',
  },
  courseHeaderText: {
    marginTop: 5,
    color: '#42505C',
    fontSize: 13,
    lineHeight: 19,
  },
  checkpointCard: {
    minHeight: 76,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E3E0D8',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkpointLocked: {
    opacity: 0.56,
  },
  checkpointStep: {
    width: 42,
    height: 42,
    borderRadius: 8,
    backgroundColor: '#F1EEE6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkpointStepText: {
    color: '#68727D',
    fontWeight: '900',
  },
  checkpointStepTextComplete: {
    color: '#FFFFFF',
  },
  checkpointBody: {
    flex: 1,
  },
  checkpointTitle: {
    color: '#1F2933',
    fontSize: 15,
    fontWeight: '900',
  },
  checkpointMeta: {
    marginTop: 3,
    color: '#68727D',
    fontSize: 12,
    lineHeight: 16,
  },
  checkpointAction: {
    color: '#1F2933',
    fontSize: 12,
    fontWeight: '900',
  },
  capstonePanel: {
    marginTop: 8,
    backgroundColor: '#283845',
    borderRadius: 8,
    padding: 16,
  },
  capstoneTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  capstoneText: {
    marginTop: 5,
    color: '#D8DEE4',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 8,
    paddingRight: 12,
  },
  backIcon: {
    color: '#1F2933',
    fontSize: 18,
    fontWeight: '900',
  },
  backText: {
    color: '#1F2933',
    fontSize: 14,
    fontWeight: '800',
  },
  lessonHeader: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    borderWidth: 2,
  },
  lessonTitle: {
    marginTop: 4,
    color: '#1F2933',
    fontSize: 25,
    fontWeight: '900',
  },
  lessonMeta: {
    marginTop: 5,
    color: '#68727D',
    fontSize: 12,
    fontWeight: '700',
  },
  lessonCard: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E3E0D8',
  },
  cardTitle: {
    color: '#1F2933',
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 8,
  },
  lessonBody: {
    color: '#42505C',
    fontSize: 14,
    lineHeight: 21,
  },
  conceptRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 8,
    marginTop: 5,
  },
  conceptText: {
    flex: 1,
    color: '#42505C',
    fontSize: 13,
    lineHeight: 18,
  },
  quizCard: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E3E0D8',
  },
  quizLabel: {
    color: '#E45A3C',
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  quizQuestion: {
    marginTop: 5,
    marginBottom: 12,
    color: '#1F2933',
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '900',
  },
  optionButton: {
    minHeight: 52,
    marginBottom: 9,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E3E0D8',
    backgroundColor: '#FAFAF7',
    paddingHorizontal: 12,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  optionSelected: {
    borderColor: '#1F2933',
  },
  optionCorrect: {
    backgroundColor: '#D5F3EF',
    borderColor: '#13A89E',
  },
  optionWrong: {
    backgroundColor: '#FFE4DD',
    borderColor: '#E45A3C',
  },
  optionIndex: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    color: '#1F2933',
    textAlign: 'center',
    lineHeight: 28,
    fontWeight: '900',
  },
  optionText: {
    flex: 1,
    color: '#1F2933',
    fontSize: 14,
    fontWeight: '700',
  },
  feedbackBox: {
    borderRadius: 8,
    padding: 12,
    marginTop: 2,
  },
  feedbackGood: {
    backgroundColor: '#D5F3EF',
  },
  feedbackBad: {
    backgroundColor: '#FFE4DD',
  },
  feedbackTitle: {
    color: '#1F2933',
    fontSize: 14,
    fontWeight: '900',
  },
  feedbackText: {
    marginTop: 3,
    color: '#42505C',
    fontSize: 13,
    lineHeight: 18,
  },
  completePanel: {
    marginTop: 12,
    backgroundColor: '#1F2933',
    borderRadius: 8,
    padding: 16,
  },
  completeTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  completeText: {
    marginTop: 4,
    marginBottom: 12,
    color: '#D8DEE4',
    fontSize: 13,
    lineHeight: 19,
  },
  screenTitle: {
    color: '#1F2933',
    fontSize: 26,
    fontWeight: '900',
  },
  screenIntro: {
    marginTop: 6,
    marginBottom: 16,
    color: '#68727D',
    fontSize: 14,
    lineHeight: 20,
  },
  projectShell: {
    marginBottom: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E3E0D8',
    overflow: 'hidden',
  },
  projectHeader: {
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E3E0D8',
  },
  projectCourseTitle: {
    marginTop: 3,
    color: '#1F2933',
    fontSize: 16,
    fontWeight: '900',
  },
  projectStatus: {
    color: '#68727D',
    fontSize: 12,
    fontWeight: '900',
  },
  lockedProject: {
    padding: 16,
  },
  lockedTitle: {
    color: '#1F2933',
    fontSize: 17,
    fontWeight: '900',
  },
  lockedText: {
    marginTop: 5,
    marginBottom: 12,
    color: '#68727D',
    fontSize: 13,
    lineHeight: 19,
  },
  projectCard: {
    padding: 16,
  },
  projectTitle: {
    marginTop: 4,
    color: '#1F2933',
    fontSize: 20,
    fontWeight: '900',
  },
  projectBrief: {
    marginTop: 6,
    color: '#42505C',
    fontSize: 14,
    lineHeight: 20,
  },
  projectSubhead: {
    marginTop: 14,
    color: '#1F2933',
    fontSize: 13,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  chipRow: {
    marginTop: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 9,
    borderRadius: 8,
    backgroundColor: '#F1EEE6',
    color: '#42505C',
    fontSize: 12,
    fontWeight: '800',
  },
  badgeSummary: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  achievementCard: {
    minHeight: 76,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E3E0D8',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  achievementLocked: {
    opacity: 0.58,
  },
  achievementMark: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementMarkText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  achievementBody: {
    flex: 1,
  },
  achievementTitle: {
    color: '#1F2933',
    fontSize: 15,
    fontWeight: '900',
  },
  achievementText: {
    marginTop: 3,
    color: '#68727D',
    fontSize: 12,
    lineHeight: 17,
  },
  achievementState: {
    color: '#42505C',
    fontSize: 12,
    fontWeight: '900',
  },
  primaryButton: {
    alignSelf: 'flex-start',
    minHeight: 42,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#1F2933',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  primaryIcon: {
    width: 22,
    height: 22,
    borderRadius: 7,
    backgroundColor: '#F3B23C',
    color: '#1F2933',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '900',
  },
  primaryLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
  tabBar: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
    height: 72,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E3E0D8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 6,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 8,
    borderRadius: 8,
  },
  tabButtonActive: {
    backgroundColor: '#F1EEE6',
  },
  tabIcon: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: '#F7F6F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconActive: {
    backgroundColor: '#1F2933',
  },
  tabIconText: {
    color: '#68727D',
    fontSize: 12,
    fontWeight: '900',
  },
  tabIconTextActive: {
    color: '#FFFFFF',
  },
  tabLabel: {
    color: '#68727D',
    fontSize: 11,
    fontWeight: '800',
  },
  tabLabelActive: {
    color: '#1F2933',
  },
});
