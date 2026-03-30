<template>
  <div class="max-w-5xl mx-auto px-4 fade-in py-8 font-sarabun">
    
    <!-- Time Status Bar -->
    <div :class="`mb-8 border-l-4 p-4 rounded-xl shadow-sm flex items-center gap-3 ${timeStatus.color}`">
        <div :class="`p-2 rounded-full ${timeStatus.iconBg}`">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" v-if="timeStatus.isOpen"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" v-else><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
        </div>
        <div>
            <h3 class="font-bold text-lg">{{ timeStatus.title }}</h3>
            <p class="text-sm opacity-90">{{ timeStatus.desc }}</p>
        </div>
    </div>

    <input type="file" ref="evidenceInput" class="hidden" @change="handleEvidenceSelected" accept=".pdf,.jpg,.png,.jpeg" />
    
    <!-- Success Banner -->
    <div v-if="userData.status === 'submitted' || userData.status === 'completed'" class="bg-white rounded-3xl shadow-xl p-12 text-center border-t-8 border-green-500 mt-4 relative overflow-hidden">
      <div class="mb-6">
        <svg class="w-24 h-24 mx-auto text-green-500 opacity-20" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
      </div>
      <h2 class="text-3xl font-extrabold text-gray-800 mb-4">
        {{ userData.status === 'completed' ? 'การประเมินเสร็จสมบูรณ์' : 'ส่งแบบประเมินเรียบร้อยแล้ว' }}
      </h2>
      <p class="text-lg text-gray-600 mb-8 max-w-lg mx-auto">ข้อมูลของคุณถูกบันทึกเข้าสู่ระบบอย่างปลอดภัย</p>
      
      <div class="inline-flex items-center bg-green-50 px-6 py-3 rounded-full text-green-700 font-bold border border-green-200 mb-6">
         <span class="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></span>
         สถานะปัจจุบัน: {{ userData.status === 'completed' ? 'ประเมินเสร็จสิ้น' : 'รอการตรวจสอบ' }}
      </div>
      <br>

       <button v-if="userData.status === 'completed'" @click="downloadResultPDF" class="mt-4 mx-auto flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition transform hover:-translate-y-1">
         <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
         ดาวน์โหลดผลการประเมิน (PDF)
       </button>
    </div>

    <!-- Main Assessment Form -->
    <div v-else class="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 overflow-hidden border border-gray-100 relative">
      
      <!-- Header Banner -->
      <div class="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-8 text-white flex flex-col md:flex-row justify-between items-center gap-4 relative overflow-hidden">
         <div class="absolute right-0 top-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-12 -mt-12 blur-2xl"></div>
         <div class="relative z-10">
             <h2 class="text-3xl font-bold">แบบประเมินตนเอง</h2>
             <p class="text-indigo-100 text-sm mt-1">ปีการศึกษา 2568</p>
         </div>
      </div>

      <div class="p-8 md:p-10 space-y-10">
        
        <!-- User Info (แสดงผลอย่างเดียว ไม่มีการแก้ไขแล้ว) -->
        <div class="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-2xl border border-indigo-100 flex flex-col md:flex-row items-center gap-6">
            <div class="h-20 w-20 rounded-full bg-white border-2 border-indigo-100 flex items-center justify-center text-2xl font-bold text-indigo-600 shadow-sm overflow-hidden">
                <img v-if="userData.profilePic" :src="profilePicUrl" class="w-full h-full object-cover" />
                <span v-else>{{ userData.name ? userData.name.charAt(0) : '?' }}</span>
            </div>
            
            <div class="flex-1 text-center md:text-left">
                <h3 class="font-bold text-indigo-900 text-xl">{{ userData.name }}</h3>
                <p class="text-indigo-600 font-medium">{{ userData.department }}</p>
            </div>
        </div>
        
        <!-- Topics Loop -->
        <div v-for="(topic, idx) in topics" :key="topic.id" class="space-y-6">
          <div class="flex items-center gap-4 border-b border-gray-100 pb-4">
              <span class="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm">{{ idx + 1 }}</span>
              <h3 class="text-xl font-bold text-gray-800">{{ topic.name }}</h3>
          </div>
          <div class="grid gap-6">
            <div v-for="ind in topic.indicators" :key="ind.id" class="bg-white p-6 rounded-2xl border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all duration-300 group relative">
              
              <div class="flex justify-between items-start mb-4">
                <div class="pr-4">
                    <span class="font-bold text-gray-800 text-lg block mb-1">{{ ind.name }}</span>
                    <span class="text-sm text-gray-500 font-medium">{{ ind.description || ind.desc }}</span>
                </div>
                <span class="shrink-0 text-xs font-bold bg-gray-100 px-3 py-1.5 rounded-lg text-gray-600 border border-gray-200 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">Weight {{ ind.weight }}%</span>
              </div>

              <div class="bg-gray-50/50 p-4 rounded-xl border border-gray-100 flex flex-col md:flex-row items-center gap-6 justify-between">
                
                <div class="flex flex-col items-center md:items-start gap-2">
                    <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">คะแนนประเมินตนเอง</span>
                    <div class="flex gap-2">
                      <button v-for="s in 5" :key="s" @click="scores[ind.id]=s" 
                        :class="`w-10 h-10 rounded-full font-bold text-lg transition-all transform hover:scale-110 ${scores[ind.id]===s?'bg-indigo-600 text-white shadow-lg ring-4 ring-indigo-100':'bg-white text-gray-400 border border-gray-200 hover:border-indigo-300 hover:text-indigo-500'}`">
                        {{s}}
                      </button>
                    </div>
                </div>

                 <div class="w-full md:w-auto">
                    <button @click="triggerEvidenceUpload(ind.id)" 
                        :class="`w-full md:w-auto px-5 py-2.5 rounded-xl border transition-all flex items-center justify-center gap-2 ${userData.evidence?.[ind.id] ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-dashed border-gray-300 text-gray-500 hover:border-indigo-400 hover:text-indigo-600'}`">
                        <svg v-if="!userData.evidence?.[ind.id]" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                        <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                        <span class="text-sm font-medium truncate max-w-[150px]">
                            {{ userData.evidence?.[ind.id] ? 'เปลี่ยนไฟล์แนบ' : 'อัปโหลดหลักฐาน' }}
                        </span>
                    </button>
                    <a v-if="userData.evidence?.[ind.id]" :href="`${API_URL}${userData.evidence[ind.id]}`" target="_blank" class="text-xs text-indigo-500 hover:underline mt-1 block text-center">ดูไฟล์</a>
                 </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Submit Button -->
        <div class="mt-12 flex justify-end pt-8 border-t border-gray-100">
          <button @click="submit" :disabled="submitting || !timeStatus.isOpen" 
            :class="`px-10 py-4 bg-gray-900 text-white rounded-xl font-bold shadow-xl transition-all transform hover:-translate-y-1 flex items-center ${submitting || !timeStatus.isOpen ? 'opacity-50 cursor-not-allowed' : 'hover:bg-black'}`">
            <span v-if="submitting">กำลังส่งข้อมูล...</span>
            <span v-else class="flex items-center">ยืนยันการส่งแบบประเมิน <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg></span>
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue';
import axios from 'axios';
import Swal from 'sweetalert2';

const props = defineProps(['userData', 'topics', 'users']);
const emit = defineEmits(['update:users']);

const API_URL = 'http://localhost:3000'; 

// State
const scores = ref(props.userData.selfScore || {});
const evidenceInput = ref(null);
const submitting = ref(false);
const currentIndicatorId = ref(null);

// Time Status
const timeStatus = reactive({ 
    isOpen: true, 
    title: 'ระบบเปิดให้ประเมิน', 
    desc: 'คุณสามารถส่งแบบประเมินได้ในขณะนี้', 
    color: 'bg-green-50 border-green-200 text-green-700', 
    iconBg: 'bg-green-200' 
});

const profilePicUrl = computed(() => {
    if (props.userData.profilePic) {
        const path = props.userData.profilePic.startsWith('/') ? props.userData.profilePic : `/${props.userData.profilePic}`;
        return `${API_URL}${path}`;
    }
    return null;
});

// Check Settings
onMounted(async () => {
    try {
        const res = await axios.get(`${API_URL}/api/users/settings`);
        const now = new Date();
        const start = res.data.evaluation_start ? new Date(res.data.evaluation_start) : null;
        const end = res.data.evaluation_end ? new Date(res.data.evaluation_end) : null;

        if (start && now < start) {
            timeStatus.isOpen = false;
            timeStatus.title = "ระบบยังไม่เปิด";
            timeStatus.desc = `จะเปิดให้ทำรายการในวันที่ ${start.toLocaleString('th-TH')}`;
            timeStatus.color = "bg-yellow-50 border-yellow-200 text-yellow-700";
            timeStatus.iconBg = "bg-yellow-200";
        } else if (end && now > end) {
            timeStatus.isOpen = false;
            timeStatus.title = "หมดเวลาการประเมิน";
            timeStatus.desc = `สิ้นสุดการทำรายการเมื่อ ${end.toLocaleString('th-TH')}`;
            timeStatus.color = "bg-red-50 border-red-200 text-red-700";
            timeStatus.iconBg = "bg-red-200";
        }
    } catch(err) { console.error('Time check failed', err); }
});

// --- Evidence Upload ---
const triggerEvidenceUpload = (id) => {
    if (!timeStatus.isOpen) return Swal.fire('แจ้งเตือน', timeStatus.title, 'warning');
    currentIndicatorId.value = id;
    if (evidenceInput.value) evidenceInput.value.click();
};

const handleEvidenceSelected = async (event) => {
    const file = event.target.files[0];
    if (file && currentIndicatorId.value) {
        if (file.size > 5 * 1024 * 1024) return Swal.fire('ขนาดเกิน', 'ไฟล์ต้องไม่เกิน 5MB', 'warning');
        
        const formData = new FormData();
        formData.append('file', file);
        formData.append('userId', props.userData.id);
        formData.append('indicatorId', currentIndicatorId.value);

        try {
            const res = await axios.post(`${API_URL}/api/users/upload-evidence`, formData);
            if (!props.userData.evidence) props.userData.evidence = {};
            props.userData.evidence[currentIndicatorId.value] = res.data.filePath;
            Swal.fire({ icon:'success', title:'อัปโหลดสำเร็จ', toast:true, position:'bottom-end', showConfirmButton:false, timer:2000 });
        } catch (e) { Swal.fire('Error', 'Upload failed', 'error'); }
        event.target.value = '';
    }
};

// --- Submit Assessment ---
const submit = () => {
  if (!timeStatus.isOpen) return Swal.fire('แจ้งเตือน', timeStatus.title, 'warning');
  
  for (const topic of props.topics) {
      for (const ind of topic.indicators) {
          if (!scores.value[ind.id]) return Swal.fire({ icon:'warning', title:'ข้อมูลไม่ครบ', text:`กรุณาให้คะแนน: ${ind.name}` });
          if (!props.userData.evidence?.[ind.id]) return Swal.fire({ icon:'warning', title:'ขาดหลักฐาน', text:`กรุณาแนบไฟล์: ${ind.name}` });
      }
  }

  Swal.fire({title:'ยืนยันการส่ง?', icon:'warning', showCancelButton:true, confirmButtonColor:'#10b981'}).then(async (res)=>{
    if(res.isConfirmed){
      submitting.value=true;
      try {
          await axios.post(`${API_URL}/api/users/submit-assessment`, { userId: props.userData.id, scores: scores.value });
          emit('update:users');
          props.userData.status = 'submitted';
          Swal.fire('สำเร็จ','ส่งแบบประเมินเรียบร้อยแล้ว','success');
      } catch (err) { Swal.fire('Error', 'Submit failed', 'error'); } 
      finally { submitting.value=false; }
    }
  });
}

// PDF Logic
const downloadResultPDF = async () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const fontUrl = 'https://raw.githubusercontent.com/google/fonts/main/ofl/sarabun/Sarabun-Regular.ttf';
    try {
        const response = await fetch(fontUrl);
        const blob = await response.blob();
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = function () {
            doc.addFileToVFS('Sarabun-Regular.ttf', reader.result.split(',')[1]);
            doc.addFont('Sarabun-Regular.ttf', 'Sarabun', 'normal');
            doc.setFont('Sarabun');
            
            doc.setFontSize(20);
            doc.text(`ผลการประเมิน: ${props.userData.name}`, 14, 20);
            doc.setFontSize(14);
            doc.text(`แผนก: ${props.userData.department} | สถานะ: ${props.userData.status === 'completed' ? 'ผ่านการประเมิน' : 'รอตรวจสอบ'}`, 14, 30);
            
            let y = 40;
            props.topics.forEach(t => {
                doc.setFontSize(12);
                doc.text(t.name, 14, y);
                y += 8;
                t.indicators.forEach(i => {
                    const s = scores.value[i.id] || '-';
                    doc.setFontSize(10);
                    doc.text(`- ${i.name}: ${s} คะแนน`, 20, y);
                    y += 6;
                });
                y += 4;
            });
            doc.save(`Assessment_${props.userData.name}.pdf`);
        };
    } catch (e) { alert("PDF Error"); }
};
</script>
<style scoped>
.fade-in { animation: fadeIn 0.4s ease-out; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
</style>
