import { useState } from "react";
import { BookOpen, BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import SideBar from "./SideBar";
import VocabDetail from "./VocabDetail";
import vocabData from "../../data/toeic_vocab.json";
import "./Vocab2.scss";
const basic = [
  "Biển & Đại Dương",
  "Trường Học & Giáo Dục",
  "Động Vật & Tự Nhiên",
  "Quần Áo & Thời Trang",
  "Giao Thông & Đường Phố",
  "Thể Thao & Thi Đấu",
  "Cơ Thể & Sức Khỏe",
  "Gia Đình & Mối Quan Hệ",
];
const business = [
  "Hợp Đồng",
  "Kế Hoạch Kinh Doanh",
  "Các Quy Trình Trong Công Sở",
  "Hội Nghị",
  "Thị Trường",
  "Sự Bảo Hành",
  "Ẩm Thực & Ăn Uống",
  "Công Nghệ Cho Công Sở",
  "Nhà Cửa & Kiến Trúc",
  "Máy Vi Tính",
  "Chủ đề khác",
];
const topics = [
  {
    title: "Tiếng Anh Cơ Bản",
    description: "Từ những điều gần gũi trong cuộc sống hằng ngày.",
    Icon: BookOpen,
    groups: basic,
  },
  {
    title: "Tiếng Anh Toeic",
    description: "Vốn từ cho môi trường công sở và bài luyện TOEIC.",
    Icon: BriefcaseBusiness,
    groups: business,
  },
];
export default function Vocab2() {
  const [selected, setSelected] = useState(null);
  return (
    <div className="vocab2-page">
      <SideBar />
      <main className="main-content">
        {selected ? (
          <VocabDetail topic={selected} onBack={() => setSelected(null)} />
        ) : (
          <section className="common-section">
            <header className="section-header">
              <p className="ths-eyebrow">Từ vựng theo chủ đề</p>
              <div className="section-title">
                <h2>Thư viện từ vựng</h2>
              </div>
              <p className="section-description">
                Khám phá từ mới theo chủ đề và ngữ cảnh.
              </p>
            </header>
            <div className="common-grid">
              {topics.map(({ Icon, ...topic }) => (
                <button
                  className="common-card"
                  key={topic.title}
                  onClick={() => setSelected(topic)}
                >
                  <div className="card-content">
                    <span className="card-icon">
                      <Icon size={32} />
                    </span>
                    <div className="card-bottom">
                      <h3 className="card-title">{topic.title}</h3>
                      <p>{topic.description}</p>
                      <span className="card-progress">
                        {vocabData
                          .filter((w) =>
                            topic.groups.includes(w.topic || "Chủ đề khác"),
                          )
                          .length.toLocaleString("vi-VN")}{" "}
                        từ có sẵn <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <p className="vocab-library-note">
              Thư viện tra cứu theo chủ đề. Số từ đã học không được theo dõi
              trong phần này.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
