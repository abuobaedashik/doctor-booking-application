import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code, BookOpen } from 'lucide-react';

export default function BlogsPage() {
  const blogs = [
    {
      id: 1,
      question: 'What is useState and how does it work?',
      answer: (
        <div className="space-y-4">
          <p>
            <strong>useState</strong> is a React Hook that allows you to add state management to
            functional components. It returns an array with two elements: the current state value and
            a function to update that state.
          </p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm">
              {`const [count, setCount] = useState(0);

// count: current state value
// setCount: function to update state
// 0: initial state value

setCount(count + 1); // Updates state`}
            </pre>
          </div>
          <p>
            When you call the update function, React re-renders the component with the new state
            value. The state persists between re-renders, making it perfect for managing dynamic data
            like form inputs, toggles, counters, and more.
          </p>
        </div>
      ),
    },
    {
      id: 2,
      question: 'What is the purpose of useEffect?',
      answer: (
        <div className="space-y-4">
          <p>
            <strong>useEffect</strong> is a React Hook that handles side effects in functional
            components. Side effects include data fetching, subscriptions, DOM manipulation, and
            timers.
          </p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm">
              {`useEffect(() => {
  // Side effect code runs after render
  fetchData();

  // Cleanup function (optional)
  return () => {
    cleanup();
  };
}, [dependency]); // Dependency array`}
            </pre>
          </div>
          <p>
            The hook runs after every render by default, but you can control when it runs using the
            dependency array. An empty array means it runs once after initial render. If you include
            variables, it runs when those variables change.
          </p>
        </div>
      ),
    },
    {
      id: 3,
      question: 'What is a custom hook and when to use one?',
      answer: (
        <div className="space-y-4">
          <p>
            A <strong>custom hook</strong> is a JavaScript function that starts with "use" and can
            call other hooks. It allows you to extract and reuse stateful logic across multiple
            components.
          </p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm">
              {`function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}

// Usage in component
const width = useWindowWidth();`}
            </pre>
          </div>
          <p>
            <strong>When to use:</strong> Create custom hooks when you have complex logic repeated
            across multiple components, need to manage related state and effects together, or want to
            share stateful behavior without prop drilling.
          </p>
        </div>
      ),
    },
    {
      id: 4,
      question: 'Controlled vs Uncontrolled Components – Difference & Which is Better?',
      answer: (
        <div className="space-y-4">
          <p>
            <strong>Controlled Components:</strong> Form inputs whose values are controlled by React
            state. Every state mutation has an associated handler function.
          </p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm">
              {`// Controlled
const [name, setName] = useState('');
<input value={name} onChange={(e) => setName(e.target.value)} />`}
            </pre>
          </div>
          <p>
            <strong>Uncontrolled Components:</strong> Form inputs that manage their own state
            internally. You use refs to access their values when needed.
          </p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm">
              {`// Uncontrolled
const nameRef = useRef();
<input ref={nameRef} />
const value = nameRef.current.value;`}
            </pre>
          </div>
          <p>
            <strong>Which is better?</strong> Controlled components are generally preferred in React
            because they provide more control, easier validation, dynamic behavior, and better
            integration with React's declarative paradigm. Use uncontrolled components only for
            simple forms or when integrating with non-React code.
          </p>
        </div>
      ),
    },
    {
      id: 5,
      question: 'Explain useFormStatus()',
      answer: (
        <div className="space-y-4">
          <p>
            <strong>useFormStatus</strong> is a React Hook introduced in React 19 that provides
            status information about a form submission. It's particularly useful with Server Actions
            in Next.js.
          </p>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm">
              {`import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending, data, method, action } = useFormStatus();

  return (
    <button disabled={pending}>
      {pending ? 'Submitting...' : 'Submit'}
    </button>
  );
}`}
            </pre>
          </div>
          <p>
            The hook returns an object with <code>pending</code> (boolean indicating if form is
            submitting), <code>data</code> (FormData being submitted), <code>method</code> (HTTP
            method), and <code>action</code> (reference to the action function).
          </p>
          <p>
            <strong>Important:</strong> useFormStatus must be called from a component that is
            rendered inside a form. It cannot be called on the same component that renders the form.
            This hook is perfect for showing loading states, disabling buttons during submission, and
            providing feedback to users during form processing.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="h-10 w-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">React Hooks Guide</h1>
          </div>
          <p className="text-lg text-gray-600">
            Understanding essential React Hooks and best practices for modern web development
          </p>
        </div>

        <div className="space-y-6">
          {blogs.map((blog) => (
            <Card key={blog.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700">
                <div className="flex items-start gap-3">
                  <Badge className="bg-white text-blue-700 hover:bg-white mt-1">
                    Q{blog.id}
                  </Badge>
                  <CardTitle className="text-white text-xl leading-relaxed">
                    {blog.question}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="prose prose-gray max-w-none">{blog.answer}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-12 bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Code className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  Keep Learning
                </h3>
                <p className="text-gray-700">
                  React Hooks revolutionize how we write components. Practice using these hooks in
                  real projects to master them. Always remember: hooks must be called at the top
                  level of your component and cannot be called conditionally.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
