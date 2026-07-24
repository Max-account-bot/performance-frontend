<template>
  <div class="container">
    <div class="card">
      <h2>月度绩效数据填报</h2>
      <form @submit.prevent="submitForm">
        <div class="field">
          <label>员工</label>
          <select v-model="form.employeeId" required>
            <option value="" disabled>请选择员工...</option>
            <option v-for="emp in employees" :key="emp.id" :value="emp.id">
              {{ emp.name }} - {{ emp.department }}
            </option>
          </select>
        </div>
        <div class="field">
          <label>月份</label>
          <input v-model="form.month" type="month" required />
        </div>
        <div class="field">
          <label>业绩金额（万元）</label>
          <input v-model="form.salesAmount" type="number" step="0.01" min="0" required placeholder="例如 12.5" />
        </div>
        <div class="field">
          <label>新客户数量</label>
          <input v-model="form.newCustomers" type="number" min="0" required placeholder="例如 15" />
        </div>
        <div class="field">
          <label>任务完成率（%）</label>
          <input v-model="form.taskCompletion" type="number" step="0.1" min="0" max="100" placeholder="例如 95.5" />
        </div>
        <div class="field">
          <label>备注说明</label>
          <textarea v-model="form.notes" rows="3" placeholder="补充说明..."></textarea>
        </div>
        <button type="submit" :disabled="loading">
          {{ loading ? '提交中...' : '提交审批' }}
        </button>
        <div v-if="message" class="msg success">{{ message }}</div>
        <div v-if="error" class="msg error">{{ error }}</div>
      </form>
    </div>
  </div>
</template>

<script>
import api from '../api.js'

export default {
  data() {
    return {
      employees: [],
      form: {
        employeeId: '',
        month: new Date().toISOString().slice(0, 7),
        salesAmount: '',
        newCustomers: '',
        taskCompletion: '',
        notes: ''
      },
      loading: false,
      message: '',
      error: ''
    }
  },
  async mounted() {
    try {
      const res = await api.get('/employees')
      this.employees = res.data
    } catch (e) {
      console.error('Failed to load employees', e)
    }
  },
  methods: {
    async submitForm() {
      this.loading = true
      this.message = ''
      this.error = ''
      try {
        const res = await api.post('/performance/submit', this.form)
        this.message = res.data.message
        this.form.salesAmount = ''
        this.form.newCustomers = ''
        this.form.taskCompletion = ''
        this.form.notes = ''
      } catch (err) {
        this.error = '提交失败，请重试'
      }
      this.loading = false
    }
  }
}
</script>

<style scoped>
.card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
h2 {
  text-align: center;
  color: #1890ff;
  margin-bottom: 24px;
  font-size: 20px;
}
.field {
  margin-bottom: 16px;
}
label {
  display: block;
  font-weight: 600;
  margin-bottom: 6px;
  color: #555;
  font-size: 14px;
}
input, textarea, select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  font-size: 15px;
  transition: border-color 0.2s;
  background: #fafafa;
}
input:focus, textarea:focus, select:focus {
  border-color: #1890ff;
  outline: none;
  background: white;
}
button {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #1890ff, #36cfc9);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 8px;
  transition: opacity 0.2s;
}
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
button:hover:not(:disabled) {
  opacity: 0.9;
}
.msg {
  text-align: center;
  margin-top: 12px;
  padding: 8px;
  border-radius: 6px;
  font-size: 14px;
}
.success {
  color: #52c41a;
  background: #f6ffed;
}
.error {
  color: #ff4d4f;
  background: #fff2f0;
}
</style>
