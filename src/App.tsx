import { 
  Search, 
  Bell, 
  Plus, 
  Filter, 
  ArrowUpDown, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight,
  MoreHorizontal
} from 'lucide-react';
import { useState } from 'react';

// Types
type Status = 'in_progress' | 'urgent' | 'completed' | 'pending';

interface Request {
  id: string;
  title: string;
  description: string;
  illustration: string;
  status: Status;
  solution: string;
  ctoSolution: {
    title: string;
    description: string;
  };
  feedback: {
    user: string;
    avatar: string;
    time: string;
    comment: string;
  } | null;
}

// Mock Data
const MOCK_DATA: Request[] = [
  {
    id: '#4074',
    title: 'Nâng cấp Microservices',
    description: 'Cần tách module thanh toán ra khỏi lõi hệ thống ...',
    illustration: 'https://picsum.photos/seed/microservices/300/150',
    status: 'in_progress',
    solution: 'Sử dụng Docker Swarm kết hợp Redis Queue...',
    ctoSolution: {
      title: 'Kiến trúc hóa K8s',
      description: 'Ưu tiên chuyển dịch sang K8s hoàn toàn để auto-scaling. Cần audit lại database schema.'
    },
    feedback: {
      user: 'Nguyễn An',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=An',
      time: '10:45 AM',
      comment: 'Kế hoạch rất khả thi, đã cập nhật backlog.'
    }
  },
  {
    id: '#4075',
    title: 'Bảo mật API Endpoint',
    description: 'Nghi ngờ có lỗ hổng IDOR tại các endpoint quản lý...',
    illustration: 'https://picsum.photos/seed/security/300/150',
    status: 'urgent',
    solution: 'Review middleware authentication...',
    ctoSolution: {
      title: 'Triển khai RBAC',
      description: 'Cấu hình lại tầng Gateway, áp dụng chính sách zero-trust cho tất cả internal API.'
    },
    feedback: {
      user: 'Trần Bình',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Binh',
      time: 'Hôm qua',
      comment: 'Đã fix nóng các endpoint quan trọng nhất.'
    }
  },
  {
    id: '#4076',
    title: 'Tối ưu Database',
    description: 'Latency tăng cao vào giờ cao điểm (19h-21h).',
    illustration: 'https://picsum.photos/seed/database/300/150',
    status: 'completed',
    solution: 'Thêm index cho các trường query thường xuyên.',
    ctoSolution: {
      title: 'Sharding & Replication',
      description: 'Cần thiết lập Read Replicas cho báo cáo. Xem xét dùng MongoDB cho log.'
    },
    feedback: {
      user: 'CTO Team',
      avatar: 'CT', // Initials fallback
      time: '2 giờ trước',
      comment: 'Monitor lại sau 24h triển khai index.'
    }
  },
  {
    id: '#4077',
    title: 'Tích hợp AI Search',
    description: 'Nghiên cứu áp dụng Vector Search cho sản phẩm.',
    illustration: 'https://picsum.photos/seed/ai/300/150',
    status: 'pending',
    solution: 'Sử dụng Pinecone hoặc Milvus...',
    ctoSolution: {
      title: '',
      description: 'Chưa có giải pháp từ CTO...'
    },
    feedback: null
  }
];

const StatusBadge = ({ status }: { status: Status }) => {
  const styles = {
    in_progress: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    urgent: 'bg-red-100 text-red-800 border-red-200',
    completed: 'bg-green-100 text-green-800 border-green-200',
    pending: 'bg-gray-100 text-gray-800 border-gray-200',
  };

  const labels = {
    in_progress: 'Đang triển khai',
    urgent: 'Khẩn cấp',
    completed: 'Đã hoàn thành',
    pending: 'Chờ duyệt',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};

const Avatar = ({ src, alt, fallback }: { src?: string, alt: string, fallback: string }) => {
  if (src && src.startsWith('http')) {
    return <img src={src} alt={alt} className="w-8 h-8 rounded-full object-cover" />;
  }
  return (
    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
      {fallback}
    </div>
  );
};

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Search */}
          <div className="flex-1 max-w-xl relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Tìm kiếm yêu cầu, giải pháp..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-gray-500 relative">
              <Bell className="h-6 w-6" />
              <span className="absolute top-1.5 right-2 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 gap-2">
              <Plus className="h-4 w-4" />
              Thêm Mới (Add New)
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Bảng Quản Lý Yêu Cầu Kỹ Thuật
          </h1>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <button className="inline-flex items-center justify-between w-40 px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                Tất cả trạng thái
                <ChevronDown className="h-4 w-4 text-gray-500 ml-2" />
              </button>
            </div>
            
            <button className="inline-flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 gap-2">
              <Filter className="h-4 w-4 text-gray-500" />
              Lọc
            </button>
            
            <button className="inline-flex items-center px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 gap-2">
              <ArrowUpDown className="h-4 w-4 text-gray-500" />
              Sắp xếp
            </button>
          </div>
        </div>

        {/* Data Grid */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-20">
                    ID
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-64">
                    YÊU CẦU (REQUEST)
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-64">
                    MINH HỌA (ILLUSTRATION)
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-64">
                    GIẢI PHÁP (SOLUTION)
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-64">
                    GIẢI PHÁP CỦA CTO
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-64">
                    PHẢN HỒI (FEEDBACK)
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {MOCK_DATA.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 align-top">
                      {item.id}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 align-top">
                      <div className="font-semibold mb-1">{item.title}</div>
                      <div className="text-gray-500 text-xs leading-relaxed">{item.description}</div>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="h-24 w-full bg-gray-100 rounded border border-gray-200 overflow-hidden relative group">
                         {/* Placeholder for the illustration - using a simple grid pattern to mimic the screenshot */}
                         <div className="absolute inset-0 opacity-50" 
                              style={{ 
                                backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)', 
                                backgroundSize: '20px 20px' 
                              }}>
                         </div>
                         <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/5">
                            <span className="text-xs text-gray-600 font-medium">Xem ảnh</span>
                         </div>
                         {/* Actual image if available, but using the CSS pattern to match the "blueprint" look of the screenshot */}
                         <img src={item.illustration} alt="" className="w-full h-full object-cover opacity-20 mix-blend-multiply" />
                      </div>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="mb-2">
                        <StatusBadge status={item.status} />
                      </div>
                      <div className="text-sm text-gray-600 italic">
                        {item.solution}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="border-l-4 border-blue-500 pl-3">
                        {item.ctoSolution.title && (
                          <div className="text-sm font-semibold text-blue-700 mb-1">
                            {item.ctoSolution.title}
                          </div>
                        )}
                        <div className={`text-sm text-gray-600 ${!item.ctoSolution.title ? 'italic text-gray-400' : ''}`}>
                          {item.ctoSolution.description}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 align-top">
                      {item.feedback ? (
                        <div className="flex gap-3">
                          <div className="flex-shrink-0">
                            <Avatar 
                              src={item.feedback.avatar.startsWith('http') ? item.feedback.avatar : undefined} 
                              alt={item.feedback.user} 
                              fallback={item.feedback.avatar} 
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium text-gray-900">{item.feedback.user}</span>
                              <span className="text-xs text-gray-400">{item.feedback.time}</span>
                            </div>
                            <p className="text-sm text-gray-600">
                              {item.feedback.comment}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400 italic">Chưa có phản hồi</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Hiển thị <span className="font-medium">1</span> đến <span className="font-medium">10</span> trong số <span className="font-medium">248</span> yêu cầu
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <span className="sr-only">Previous</span>
                    <span className="px-2">Trước</span>
                  </button>
                  <button aria-current="page" className="z-10 bg-blue-50 border-blue-500 text-blue-600 relative inline-flex items-center px-4 py-2 border text-sm font-medium">
                    1
                  </button>
                  <button className="bg-white border-gray-300 text-gray-500 hover:bg-gray-50 relative inline-flex items-center px-4 py-2 border text-sm font-medium">
                    2
                  </button>
                  <button className="bg-white border-gray-300 text-gray-500 hover:bg-gray-50 relative inline-flex items-center px-4 py-2 border text-sm font-medium">
                    3
                  </button>
                  <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <span className="sr-only">Next</span>
                    <span className="px-2">Sau</span>
                  </button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
