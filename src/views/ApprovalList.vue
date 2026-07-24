<template>
  <div class="container">
    <div class="card">
      <h2>待审批列表</h2>
      <div v-if="loading" class="loading">加载中...</div>
      <div v-else-if="approvals.length === 0" class="empty">
        <div class="empty-icon">&#x2705;</div>
        <p>全部处理完毕，暂无待审批项</p>
      </div>
      <div v-else>
        <div v-for="item in approvals" :key="item.id" class="approval-card">
          <div class="approval-header">
            <div class="approval-id">审批 #{{ item.id }}</div>
            <span class="badge pending">待审批</span>
          </div>
          <div class="approval-body">
            <div class="info-row">
              <span class="label">申请人：</span>
              <span class="value">{{ item.applicantName }}</span>
            </div>
            <div class="info-row">
              <span class="label">部门：</span>
              <span class="value">{{ item.applicantDept }}</span>
            </div>
            <div class="info-row">
              <span class="label">月份：</span>
              <span class="value">{{ item.month }}</span>
            </div>
            <div class="info-row">
              <span class="label">业绩金额：</span>
              <span class="value highlight">{{ Number(item.salesAmount).toLocaleString() }} 万元</span>
            </div>
            <div class="info-row">
              <span class="label">新客户数：</span>
              <span class="value">{{ item.newCustomers }}</span>
            </div>
            <div v-if="item.notes" class="info-row">
              <span class="label">备注：</span>
              <span class="value notes">{{ item.notes }}</span>
            </div>
          </div>
          <div class="approval-actions">
            <textarea
              v-model="comments[item.id]"
              placeholder="审批意见（可选）..."
              rows="2"
            ></textarea>
            <div class="btn-row">
              <button class="approve" @click="decide(item.id, 'approved')">
                同意
              </button>
              <button class="reject" @click="decide(item.id, 'rejected')">
                拒绝
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="history.length > 0" class="card history-card">
      <h3>最近审批记录</h3>
      <div v-for="item in history" :key="'h-' + item.id" class="history-item">
        <span :class="['badge', item.status]">{{ item.status === 'approved' ? '已通过' : '已拒绝' }}</span>
        <span class="history-text">#{{ item.id }} - {{ item.applicantName }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api.js'

export default {
  data() {
    return {
      approvals: [],
      history: [],
      comments: {},
      loading: false
    }
  },
  mounted() {
    this.fetchApprovals()
  },
  methods: {
    async fetchApprovals() {
      this.loading = true
      try {
        const res = await api.get('/approval/pending')
        this.approvals = res.data
      } catch (err) {
        console.error('Failed to load approvals', err)
      }
      this.loading = false
    },
    async decide(id, decision) {
      try {
        const res = await api.post(`/approval/${id}/decide`, {
          decision: decision,
          comment: this.comments[id] || ''
        })
        const item = this.approvals.find(a => a.id === id)
        if (item) {
          item.status = decision
          this.history.unshift(item)
          this.approvals = this.approvals.filter(a => a.id !== id)
        }
        alert(res.data.message)
      } catch (err) {
        alert('操作失败，请重试')
      }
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
  margin-bottom: 16px;
}
h2 {
  text-align: center;
  color: #1890ff;
  margin-bottom: 20px;
  font-size: 20px;
}
h3 {
  color: #333;
  margin-bottom: 12px;
  font-size: 16px;
}
.approval-card {
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  margin-bottom: 16px;
  overflow: hidden;
}
.approval-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #fafafa;
  border-bottom: 1px solid #f0f0f0;
}
.approval-id {
  font-weight: 700;
  color: #333;
}
.badge {
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}
.badge.pending { background: #fff7e6; color: #faad14; }
.badge.approved { background: #f6ffed; color: #52c41a; }
.badge.rejected { background: #fff2f0; color: #ff4d4f; }
.approval-body {
  padding: 12px 16px;
}
.info-row {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  border-bottom: 1px solid #fafafa;
}
.label {
  color: #888;
  font-size: 14px;
}
.value {
  font-weight: 500;
  font-size: 14px;
}
.highlight {
  color: #1890ff;
  font-weight: 700;
}
.notes {
  color: #666;
  font-style: italic;
}
.approval-actions {
  padding: 12px 16px;
  background: #fafafa;
}
textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 10px;
  resize: vertical;
  box-sizing: border-box;
}
.btn-row {
  display: flex;
  gap: 10px;
}
button {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  color: white;
  cursor: pointer;
  transition: opacity 0.2s;
}
button:hover { opacity: 0.85; }
.approve { background: #52c41a; }
.reject { background: #ff4d4f; }
.loading, .empty {
  text-align: center;
  color: #999;
  padding: 40px;
}
.empty-icon {
  font-size: 48px;
  margin-bottom: 12px;
}
.history-card {
  background: #fafafa;
}
.history-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}
.history-text {
  font-size: 14px;
  color: #555;
}
</style>
