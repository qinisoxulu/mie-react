export default function Nav() {
    return (
        <div className="flex justify-between items-center">
            <img src="/icons/user.webp" alt="User" className="size-10 bg-white rounded-full p-1"/>
            <div className="flex gap-2 justify-between items-center bg-white rounded-full px-4 py-2">
                <h4 className="font-medium">Abuja, Nigeria</h4>
                <img src="/icons/arrow-down.png" alt="Arrow Down" className="size-4"/>
            </div>
            <img src="/icons/notification.png" alt="Notification" className="size-10 bg-white rounded-full p-2"/>
        </div>
    );
}