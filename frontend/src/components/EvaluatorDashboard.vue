<template>
  <div class="max-w-7xl mx-auto px-4 fade-in py-8">
    <!-- List View -->
    <div v-if="!selectedUser">
      <div class="flex items-center justify-between mb-8">
        <div>
            <h2 class="text-3xl font-extrabold text-slate-800">การประเมินผลบุคลากร</h2>
            <p class="text-slate-500 mt-1">รายชื่อบุคลากรที่ส่งแบบประเมินและรอการตรวจสอบ</p>
        </div>
        <div class="flex gap-3">
             <span class="px-4 py-2 bg-yellow-50 text-yellow-700 rounded-lg font-bold border border-yellow-200 text-sm">รอประเมิน: {{ submittedUsers.filter(u=>u.status==='submitted').length }}</span>
             <span class="px-4 py-2 bg-green-50 text-green-700 rounded-lg font-bold border border-green-200 text-sm">เสร็จสิ้น: {{ submittedUsers.filter(u=>u.status==='completed').length }}</span>
        </div>
      </div>

      <div v-if="submittedUsers.length === 0" class="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
         <div class="text-slate-300 mb-3">
            <svg class="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
         </div>
         <p class="text-slate-400 text-lg">ยังไม่มีรายการที่ต้องประเมินในขณะนี้</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="user in submittedUsers" :key="user.id" 
             class="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-200 cursor-pointer relative overflow-hidden"
             @click="openEvaluate(user)">
          
          <div :class="`absolute top-0 left-0 w-1.5 h-full ${user.status === 'completed' ? 'bg-green-500' : 'bg-yellow-400'}`"></div>
          
          <div class="flex justify-between items-start mb-4 pl-4">
             <div class="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-xl font-bold text-slate-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {{ user.name.charAt(0) }}
             </div>
             <span :class="`px-3 py-1 rounded-full text-xs font-bold border ${user.status === 'completed' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-yellow-50 text-yellow-700 border-yellow-200'}`">
                {{ user.status === 'completed' ? 'เสร็จสิ้น' : 'รอประเมิน' }}
             </span>
          </div>

          <div class="pl-4">
             <h3 class="font-bold text-lg text-slate-800 mb-1 group-hover:text-indigo-600 transition">{{ user.name }}</h3>
             <p class="text-sm text-slate-500">{{ user.department }}</p>
          </div>
          
          <div class="mt-6 pl-4 flex justify-end">
             <button class="text-sm font-bold text-indigo-600 flex items-center group-hover:translate-x-1 transition-transform">
                {{ user.status === 'completed' ? 'แก้ไขผลการประเมิน' : 'เริ่มการประเมิน' }} 
                <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
             </button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Evaluation Form -->
    <div v-else class="fade-in">
      <button @click="selectedUser = null" class="mb-6 flex items-center text-slate-500 hover:text-indigo-600 transition font-medium">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          กลับหน้ารายชื่อ
      </button>

      <div class="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div class="bg-slate-900 px-8 py-6 text-white flex flex-col md:flex-row justify-between items-center">
            <div class="flex items-center gap-4">
                <div class="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center text-xl font-bold">{{ selectedUser.name.charAt(0) }}</div>
                <div>
                    <h2 class="text-xl font-bold">{{ selectedUser.name }}</h2>
                    <p class="text-slate-400 text-sm">{{ selectedUser.department }}</p>
                </div>
            </div>
            <div class="mt-4 md:mt-0">
                <span class="bg-white/10 px-4 py-2 rounded-lg text-sm border border-white/10">ปีการศึกษา 2568</span>
            </div>
        </div>

        <div class="p-8 md:p-10 space-y-10">
            <div v-for="(topic, idx) in topics" :key="topic.id" class="space-y-4">
                <div class="flex items-center gap-3 border-b border-slate-100 pb-3">
                    <span class="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm shadow">{{ idx + 1 }}</span>
                    <h3 class="text-lg font-bold text-slate-800">{{ topic.name }}</h3>
                </div>

                <div class="grid gap-4">
                    <div v-for="ind in topic.indicators" :key="ind.id" class="bg-slate-50 p-6 rounded-2xl border border-slate-200 transition hover:border-indigo-200">
                        <div class="flex flex-col md:flex-row gap-6">
                            <div class="flex-1">
                                <h4 class="font-bold text-slate-700 mb-1">{{ ind.name }}</h4>
                                <p class="text-sm text-slate-500 mb-4">{{ ind.description }}</p>
                                
                                <div class="flex flex-wrap gap-3">
                                    <!-- Self Score Badge -->
                                    <div class="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
                                        <span class="text-xs font-bold text-slate-400 uppercase">ประเมินตนเอง:</span>
                                        <span class="text-sm font-bold text-indigo-600">{{ getSelfScore(selectedUser, ind.id) }} / 5</span>
                                    </div>

                                    <!-- Evidence Button (แก้ไขการดึงไฟล์แนบที่นี่) -->
                                    <a v-if="getEvidenceUrl(selectedUser, ind.id)" 
                                       :href="getEvidenceUrl(selectedUser, ind.id)" 
                                       target="_blank"
                                       class="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg border border-blue-100 hover:bg-blue-100 transition text-xs font-bold">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path></svg>
                                        ดูหลักฐานแนบ
                                    </a>
                                    <span v-else class="inline-flex items-center gap-2 bg-gray-100 text-gray-400 px-3 py-1.5 rounded-lg border border-gray-200 text-xs">
                                        ไม่มีหลักฐาน
                                    </span>
                                </div>
                            </div>

                            <!-- Rating Area -->
                            <div class="flex flex-col items-end gap-2 min-w-[240px]">
                                <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">คะแนนประเมิน (กรรมการ)</span>
                                <div class="flex bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
                                    <button v-for="s in 5" :key="s" @click="scores[ind.id]=s" 
                                        :class="`w-10 h-10 rounded-lg font-bold text-sm transition-all ${scores[ind.id]===s ? 'bg-indigo-600 text-white shadow-md transform scale-110' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`">
                                        {{ s }}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Submit -->
            <div class="pt-8 border-t border-slate-100 flex justify-end">
                <button @click="submit" class="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-indigo-200 transition transform hover:-translate-y-1 flex items-center">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    บันทึกผลการประเมิน
                </button>
            </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import axios from 'axios';
import Swal from 'sweetalert2';

const props = defineProps(['users', 'topics']);
const emit = defineEmits(['update:users']);

const selectedUser = ref(null);
const scores = ref({});

// Only show users who have submitted or completed
const submittedUsers = computed(() => {
    return props.users.filter(u => u.status === 'submitted' || u.status === 'completed');
});

// ฟังก์ชันช่วยดึงคะแนนตนเอง (แก้ปัญหา JSON String จากฐานข้อมูล)
const getSelfScore = (user, indId) => {
    if (!user || !user.selfScore) return '-';
    let sScore = user.selfScore;
    if (typeof sScore === 'string') {
        try { sScore = JSON.parse(sScore); } catch (e) { return '-'; }
    }
    return sScore[indId] || '-';
};

// ฟังก์ชันช่วยดึง URL ไฟล์แนบให้ถูกต้องและปลอดภัย (แก้ปัญหาคลิกแล้วหาไฟล์ไม่เจอ)
const getEvidenceUrl = (user, indId) => {
    if (!user || !user.evidence) return null;
    let evidenceObj = user.evidence;
    
    // แปลงข้อมูลกรณี Database ส่งมาเป็น String
    if (typeof evidenceObj === 'string') {
        try {
            evidenceObj = JSON.parse(evidenceObj);
        } catch (e) {
            return null;
        }
    }
    
    const filePath = evidenceObj[indId];
    if (!filePath) return null;
    
    // เติม Slash ให้สมบูรณ์ ป้องกัน URL เบี้ยว (เช่น http://localhost:3000uploads/...)
    return filePath.startsWith('/') ? `http://localhost:3000${filePath}` : `http://localhost:3000/${filePath}`;
};

const openEvaluate = (user) => {
    selectedUser.value = user;
    
    // โหลดคะแนนที่เคยประเมินแล้ว (ถ้ามี)
    let evalScore = user.evaluatorScore;
    if (typeof evalScore === 'string') {
        try { evalScore = JSON.parse(evalScore); } catch (e) { evalScore = {}; }
    }
    scores.value = evalScore ? { ...evalScore } : {};
};

const submit = () => {
    Swal.fire({
        title: 'ยืนยันผลการประเมิน?',
        text: "คุณต้องการบันทึกคะแนนใช่หรือไม่",
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#4f46e5',
        confirmButtonText: 'ยืนยัน',
        cancelButtonText: 'ยกเลิก'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                await axios.post('http://localhost:3000/api/users/submit-evaluation', {
                    userId: selectedUser.value.id,
                    scores: scores.value
                });
                
                emit('update:users');
                selectedUser.value = null; // Go back to list
                
                Swal.fire({
                    title: 'เรียบร้อย!',
                    text: 'บันทึกผลการประเมินสำเร็จ',
                    icon: 'success',
                    timer: 1500,
                    showConfirmButton: false
                });
            } catch (err) {
                Swal.fire('เกิดข้อผิดพลาด', 'ไม่สามารถบันทึกได้', 'error');
            }
        }
    });
};
</script>

<style scoped>
.fade-in { animation: fadeIn 0.3s ease-out; }
@keyframes fadeIn { 
  from { opacity: 0; transform: translateY(10px); } 
  to { opacity: 1; transform: translateY(0); } 
}
</style>