<template>
  <div class="container">
    <div class="card">
      <h2>绩效数据汇总</h2>
      <div class="filter">
        <label>选择月份：</label>
        <input v-model="month" type="month" @change="fetchData" />
      </div>

      <div v-if="loading" class="loading">加载中...</div>
      <div v-else-if="data.length === 0" class="empty">该月份暂无数据</div>

      <div v-else>
        <div class="stats-row">
          <div class="stat-card blue">
            <div class="stat-value">{{ totalSales }}</div>
            <div class="stat-label">总业绩（万元）</div>
          </div>
          <div class="stat-card green">
            <div class="stat-value">{{ totalCustomers }}</div>
            <div class="stat-label">新客户总数</div>
          </div>
          <div class="stat-card orange">
            <div class="stat-value">{{ avgCompletion }}%</div>
            <div class="stat-label">平均完成率</div>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>姓名</th>
                <th>部门</th>
                <th>业绩（万元）</th>
                <th>新客户</th>
                <th>完成率</th>
                <th>备注</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, idx) in data" :key="idx">
                <td>{{ item.employeeName }}</td>
                <td><span class="tag">{{ item.department }}</span></td>
                <td class="num">{{ Number(item.salesAmount).toLocaleString() }}</td>
                <td class="num">{{ item.newCustomers }}</td>
                <td class="num">
                  <span :class="completionClass(item.taskCompletion)">
                    {{ item.taskCompletion }}%
                  </span>
                </td>
                <td class="notes-cell">{{ item.notes || '-' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api.js'

export default {
  data() {
    return {
      month: new Date().toISOString().slice(0, 7),
      data: [],
      loading: false
    }
  },
  computed: {
    totalSales() {
      return this.data.reduce((s, i) => s + Number(i.salesAmount || 0), 0).toLocaleString()
    },
    totalCustomers() {
      return this.data.reduce((s, i) => s + Number(i.newCustomers || 0), 0)
    },
    avgCompletion() {
      if (this.data.length === 0) return 0
      const sum = this.data.reduce((s, i) => s + Number(i.taskCompletion || 0), 0)
      return (sum / this.data.length).toFixed(1)
    }
  },
  mounted() {
    this.fetchData()
  },
  methods: {
    async fetchData() {
      if (!this.month) return
      this.loading = true
      try {
        const res = await api.get('/performance/summary', { params: { month: this.month } })
        this.data = res.data
      } catch (err) {
        console.error('Failed to load data', err)
      }
      this.loading = false
    },
    completionClass(val) {
      const n = Number(val)
      if (n >= 90) return 'high'
      if (n >= 70) return 'mid'
      return 'low'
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
  margin-bottom: 20px;
  font-size: 20px;
}
.filter {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}
.filter label {
  font-weight: 600;
  color: #555;
}
.filter input {
  padding: 8px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  font-size: 14px;
}
.stats-row {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}
.stat-card {
  flex: 1;
  padding: 16px;
  border-radius: 10px;
  text-align: center;
}
.stat-card.blue { background: #e6f7ff; }
.stat-card.green { background: #f6ffed; }
.stat-card.orange { background: #fff7e6; }
.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #333;
}
.stat-label {
  font-size: 12px;
  color: #888;
  margin-top: 4px;
}
.table-wrap {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
th {
  background: #1890ff;
  color: white;
  padding: 10px 8px;
  text-align: center;
  font-weight: 600;
}
td {
  padding: 10px 8px;
  border-bottom: 1px solid #f0f0f0;
  text-align: center;
}
tr:hover { background: #fafafa; }
.num { font-variant-numeric: tabular-nums; }
.tag {
  background: #f0f5ff;
  color: #2f54eb;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}
.high { color: #52c41a; font-weight: 600; }
.mid { color: #faad14; font-weight: 600; }
.low { color: #ff4d4f; font-weight: 600; }
.notes-cell { text-align: left; color: #888; font-size: 13px; }
.loading, .empty {
  text-align: center;
  color: #999;
  padding: 40px;
}
</style>
