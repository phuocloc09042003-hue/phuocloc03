import { useParams } from "react-router-dom";

export default function BookDetail() {
  const { id } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-purple-600">Book Detail</h1>
      <p>Đang xem chi tiết sách có ID: {id}</p>
    </div>
  );
}
