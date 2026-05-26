import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export function NotFoundPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-paper p-4 text-center">
      <div>
        <h1 className="text-4xl font-black">Không tìm thấy trang</h1>
        <p className="mt-2 text-ink/65">Đường dẫn này chưa có trong HairMatch AI.</p>
        <Link to="/" className="mt-5 inline-block">
          <Button>Về trang chủ</Button>
        </Link>
      </div>
    </div>
  );
}
