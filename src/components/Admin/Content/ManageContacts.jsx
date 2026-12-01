import React, { useEffect, useState } from 'react';
import { getContacts, updateContact } from '../../../services/learningService';

const labels = {new:'Mới',read:'Đã đọc',resolved:'Đã xử lý'};
export default function ManageContacts() {
  const [data,setData] = useState({items:[],total:0});
  const [page,setPage] = useState(1);
  const [status,setStatus] = useState('');
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');
  const [refresh,setRefresh] = useState(0);
  const [saving,setSaving] = useState(null);
  useEffect(()=>{let active=true;setLoading(true);setError('');getContacts(page,status).then(response=>{if(active)setData(response.data);}).catch(()=>{if(active)setError('Chưa tải được phản hồi. Hãy thử lại.');}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[page,status,refresh]);
  const changeStatus = async (id,next) => {setSaving(id);setError('');try{await updateContact(id,next);setRefresh(value=>value+1);}catch{setError('Chưa cập nhật được trạng thái. Hãy thử lại.');}finally{setSaving(null);}};
  return <main className="container-fluid py-4"><h1 className="h3 mb-2">Phản hồi từ học viên</h1><p className="text-muted">Các nội dung được gửi từ form liên hệ trên trang chủ.</p><div className="d-flex gap-2 mb-4"><label><span className="visually-hidden">Lọc trạng thái</span><select className="form-select" value={status} onChange={event=>{setStatus(event.target.value);setPage(1);}}><option value="">Tất cả trạng thái</option>{Object.entries(labels).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label><button className="btn btn-outline-secondary" onClick={()=>setRefresh(value=>value+1)}>Tải lại</button></div>
    {error&&<p role="alert" className="alert alert-danger">{error}</p>}{loading?<p role="status">Đang tải phản hồi…</p>:!data.items?.length?<p>Chưa có phản hồi phù hợp.</p>:data.items.map(item=><article key={item._id} className="card mb-3"><div className="card-body"><div className="d-flex justify-content-between gap-3 flex-wrap"><div><h2 className="h6">{item.name} <span className="badge text-bg-light">{labels[item.status]}</span></h2><a href={`mailto:${item.email}`}>{item.email}</a><p className="small text-muted mt-2">{new Date(item.createdAt).toLocaleString('vi-VN')}</p></div><div className="d-flex gap-2 align-items-start">{item.status!=='read'&&<button className="btn btn-sm btn-outline-primary" disabled={saving===item._id} onClick={()=>changeStatus(item._id,'read')}>Đánh dấu đã đọc</button>}{item.status!=='resolved'&&<button className="btn btn-sm btn-outline-success" disabled={saving===item._id} onClick={()=>changeStatus(item._id,'resolved')}>Đã xử lý</button>}</div></div><p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}} className="mb-0 mt-2">{item.message}</p></div></article>)}
    <div className="d-flex gap-3 align-items-center"><button className="btn btn-outline-secondary btn-sm" disabled={page<=1||loading} onClick={()=>setPage(value=>value-1)}>Trang trước</button><span>Trang {page} · {data.total} phản hồi</span><button className="btn btn-outline-secondary btn-sm" disabled={page*20>=data.total||loading} onClick={()=>setPage(value=>value+1)}>Trang sau</button></div>
  </main>;
}
