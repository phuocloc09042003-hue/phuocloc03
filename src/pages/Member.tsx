export default function Member() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-red-600">Trang dành cho thành viên</h1>
      <p className="mt-4">Bạn chỉ thấy được trang này khi đã đăng nhập.</p>
      <button
        onClick={handleLogout}
        className="mt-6 bg-gray-800 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}
