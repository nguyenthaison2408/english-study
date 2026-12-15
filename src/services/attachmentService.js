import api from '../utils/axios.config';
export const ACCEPTED_FILES = '.png,.jpg,.jpeg,.webp,.gif,.pdf,.txt,.docx,.xlsx,.pptx,.mp3,.wav';
export async function uploadAttachment(file, scope, recipient) {
 if(file.size>5*1024*1024)throw Error('Mỗi tệp tối đa 5 MB.');
 if(!file.size)throw Error('Tệp đang trống.');
 const response=await api.post('/attachments',file,{params:{scope,...(recipient?{recipient}:{})},headers:{'Content-Type':'application/octet-stream','x-file-name':encodeURIComponent(file.name)},timeout:90000});
 return response.data;
}
export async function fetchAttachment(file) { const response=await api.get('/attachments/'+file.id,{responseType:'blob'}); return new Blob([response.data],{type:file.mime}); }
export const fileSize=size=>size<1024*1024?Math.ceil(size/1024)+' KB':(size/(1024*1024)).toFixed(1)+' MB';
