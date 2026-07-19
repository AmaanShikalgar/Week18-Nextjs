import axios from "axios";

async function getBlogs() {
    const response = await axios.get(
        "https://jsonplaceholder.typicode.com/todos/"
    );
    return response.data;
}

interface ITodo {
    id: number;
    title: string;
    completed: boolean;
}

export default async function Blogs() {
    const blogs = await getBlogs();

    return (
        <div>
            {blogs.map((blog: ITodo) => (
                <Todo
                    key={blog.id}
                    id={blog.id}
                    title={blog.title}
                    completed={blog.completed}
                />
            ))}
        </div>
    );
}

function Todo({ title, completed }: ITodo) {
    return (
        <div>
            {title} {completed ? "done!" : "not done!"}
        </div>
    );
}