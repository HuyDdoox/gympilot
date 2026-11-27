# CÀI REACT NEXT

> **Nguồn**: Đề bài gốc tại `docs/labs/docx/cài react next.docx`

Creating a React App

Installation

tạo project:

npx create-next-app@latest

Nếu lỗi:

npm audit fix –force

vào file package.json

"dev": "PORT=3003 next dev --turbopack",hoặc "dev": "next dev -p 3003"

cd wd21201

npm run dev

sửa nội dung thành tên project của mình:

Tạo routing:

tạo folder trong “app” => tạo file page.js/page.jsx/page.tsx

//tạo component:

https://react.dev/learn/your-first-component

//gọi component

//PROP trong component:

https://react.dev/learn/passing-props-to-a-component

b1: Trong component khai báo PROP (person, size)

b2: gọi component “Avatar” trong "Profile” và truyền dữ liệu vào:

//fetch data: https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating

//state

https://nextjs.org/docs/app/building-your-application/rendering/client-components

//state + fetch

https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations#useeffect

//slug:

https://nextjs.org/docs/app/building-your-application/routing/dynamic-routes

export default async function Page({

params,

}: {

params: { slug: string }

}) {

const { slug } = await params

return <div>My Post: {slug}</div>

}

//context

https://nextjs.org/docs/app/building-your-application/rendering/composition-patterns

bước 1: tạo interface:

export interface IUser {

id?: number|string;

username: string;

email?: string;

password?: string;

role?: number|string;

}

export  interface AuthContextType {

user: IUser | null;

login: (username: string, password: string) => boolean;

logout: () => void;

}

bước 2: tạo context: context/AuthContext.tsx

'use client' //bắt buộc

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {

const context = useContext(AuthContext);

if (!context) {

throw new Error("useAuth phải được sử dụng bên trong AuthProvider");

}

return context;

};

export const AuthProvider = ({ children }: { children: ReactNode }) => {

const [user, setUser] = useState<IUser | null>(null);

const login = (username: string, password: string): boolean => {

if (username === "admin" && password === "123") {

setUser({ username });

return true;

}

return false;

};

const logout = () => setUser(null);

return (

<AuthContext.Provider value={{ user, login, logout }}>

{children}

</AuthContext.Provider>

);

};

bước 3: tạo trang login

const LoginPage = () => {

const [username, setUsername] = useState<string>("");

const [password, setPassword] = useState<string>("");

const { login } = useAuth();

const router = useRouter();

const handleSubmit = (e: React.FormEvent) => {

e.preventDefault();

if (login(username, password)) {

alert("Đăng nhập thành công!");

router.push("/");

} else {

alert("Sai tài khoản hoặc mật khẩu!");

}

};

return (

<div>

<h2>Đăng nhập</h2>

<form onSubmit={handleSubmit}>

<input type="text" placeholder="Tên đăng nhập" value={username} onChange={(e) => setUsername(e.target.value)} required />

<input type="password" placeholder="Mật khẩu" value={password} onChange={(e) => setPassword(e.target.value)} required />

<button type="submit">Đăng nhập</button>

</form>

</div>

);

};

export default LoginPage;

bước 4: dùng context trong trang navbar:

export default function Nav() {

const {user} = useAuth();

return (

<nav>

<a href="/">home</a>

{user ? (user.username) : (<a href="/login">login</a>)}

</nav>

);

}

Bước 5: nhúng provider vào layout:

<AuthProvider>

<Nav/>

{children}

</AuthProvider>

Dùng reducer:

https://react.dev/learn/scaling-up-with-reducer-and-context

bước 1: tạo interface

export interface ITask {

id: number;

text: string;

done: boolean;

}

bước 2: Tạo context

export const TasksContext = createContext(null);

export const TasksDispatchContext = createContext(null);

export function tasksReducer(tasks: typeof initialTasks, action: { type: string; text?: string; task?: ITask }) {

switch (action.type) {

case 'add':

return [...tasks, { id: tasks.length + 1, text: action.text || '', done: false }];

case 'update':

return tasks.map(task =>

task.id === action.task?.id ? { ...task, ...action.task } : task

);

case 'delete':

return tasks.filter(task => task.id !== action.task!.id);

default:

throw new Error('Unknown action type');

}

}

export const initialTasks = [

{ id: 1, text: 'Task 1', done: false },

{ id: 2, text: 'Task 2', done: true },

{ id: 3, text: 'Task 3', done: false },

];

bước 3: dùng reducer đã tạo:

trong file addTask

export default function AddTask({ onAddTask }: { onAddTask: any }) {

const [text, setText] = useState('');

return (

<>

<input

placeholder="Add task"

value={text}

onChange={e => setText(e.target.value)}

/>

<button onClick={() => {

setText('');

onAddTask(text);

}}>Add</button>

</>

)

}

Trong file TaskList:

export default function TaskList({

tasks,

onChangeTask,

onDeleteTask

} :{

tasks: ITask[];

onChangeTask: any;

onDeleteTask: any;

}) {

return (

<ul>

{tasks.map(task => (

<li key={task.id}>

<Task

task={task}

onChange={onChangeTask}

onDelete={onDeleteTask}

/>

</li>

))}

</ul>

);

}

function Task({ task, onChange, onDelete }: {

task: {

id: number;

text: string;

done: boolean;

};

onChange: any;

onDelete: any;

}

) {

const [isEditing, setIsEditing] = useState(false);

let taskContent;

if (isEditing) {

taskContent = (

<>

<input

value={task.text}

onChange={e => {

onChange({

...task,

text: e.target.value

});

}} />

<button onClick={() => setIsEditing(false)}>

Save

</button>

</>

);

} else {

taskContent = (

<>

{task.text}

<button onClick={() => setIsEditing(true)}>

Edit

</button>

</>

);

}

return (

<label>

<input

type="checkbox"

checked={task.done}

onChange={e => {

onChange({

...task,

done: e.target.checked

});

}}

/>

{taskContent}

<button onClick={() => onDelete(task)}>

Delete

</button>

</label>

);

}