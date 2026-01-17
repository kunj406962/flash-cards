'use client';
import { signOut, useSession } from "next-auth/react";

export default function Home(){
    const {data: session, status}= useSession();
    const handleSignOut=()=>{
        signOut();
    }

    if (session){
        return (
            <div className="min-h-screen flex items-center justify-center bg-green-50">
                <h1 className="text-4xl font-bold text-green-900">
                    Welcome back, {session.user.name}!
                </h1>
                <button onClick={handleSignOut}>Sign Out</button>
            </div>
        );
    }

    else{
        return(
            <h1>Bro u ain't logged in</h1>
        )
    }

}