'use client'
import React from 'react'

const page = () => {
    const [name, setName] = React.useState("");
    const [role, setRole] = React.useState("");
    const [message, setMessage] = React.useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const res = await fetch('/api/developers', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                role,
                skills: ["Next.js", "MongoDB"],
                yearsOfExp: 1,
            }),
        });
        if (res.ok) {
            setMessage("Developer created successfully");
            setName("");
            setRole("");
        }
        else {
            setMessage("Failed to create developer");
        }
    }
    return (
        <div className='p-20'>
            <h1>Create Developer</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Name" onChange={(e) => setName(e.target.value)} />
                <input type="text" name="role" placeholder="Role" onChange={(e) => setRole(e.target.value)} />
                <button type="submit">Create</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    )
}

export default page