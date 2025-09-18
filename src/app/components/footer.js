"use client";

import Link from "next/link";

export default function Footer(){
    return <div className=" fixed bottom-0 w-full mx-auto p-2 flex justify-center  bg-gray-400 dark:bg-gray-800">
        <div>
            Don't sue me this is just for fun. Also, if you can give <Link href="https://abhayanepal.com.np" className="text-blue-500">me</Link> a job please.
        </div>
    </div>
}

