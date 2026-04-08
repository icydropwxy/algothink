/**
 * 犀燃闯关 - 用户系统
 * 管理用户数据、等级、积分、连续打卡
 */

class UserSystem {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        // 从localStorage加载用户数据
        const saved = localStorage.getItem('algolearn_user');
        if (saved) {
            this.currentUser = JSON.parse(saved);
        } else {
            // 创建默认游客用户
            this.currentUser = this.createDefaultUser();
        }
        
        // 检查连续打卡
        this.checkStreak();
        
        // 更新导航栏显示
        this.updateNavDisplay();
    }

    createDefaultUser() {
        return {
            id: 'guest_' + Date.now(),
            username: '犀燃修行者',
            email: null,
            avatar: null,
            level: 1,
            xp: 0,
            totalSolved: 0,
            streakDays: 0,
            lastLogin: new Date().toISOString().split('T')[0],
            title: '入境新手',
            achievements: [],
            solvedProblems: [],
            loginHistory: []
        };
    }

    // 等级配置
    get levelConfig() {
        return [
            { min: 0, max: 1000, title: '入境新手', color: '#94a3b8' },
            { min: 1000, max: 3000, title: '筑基修士', color: '#22c55e' },
            { min: 3000, max: 6000, title: '金丹修士', color: '#3b82f6' },
            { min: 6000, max: 10000, title: '逻辑思考者', color: '#8b5cf6' },
            { min: 10000, max: 15000, title: '问题解决者', color: '#f59e0b' },
            { min: 15000, max: 22000, title: '炼虚大能', color: '#f97316' },
            { min: 22000, max: 30000, title: '合体至尊', color: '#ec4899' },
            { min: 30000, max: 40000, title: '大乘圣人', color: '#ef4444' },
            { min: 40000, max: 55000, title: '渡劫半仙', color: '#dc2626' },
            { min: 55000, max: Infinity, title: '传奇程序员', color: '#fbbf24' }
        ];
    }

    // 获取当前等级信息
    getCurrentLevelInfo() {
        const xp = this.currentUser.xp;
        const config = this.levelConfig.find(l => xp >= l.min && xp < l.max);
        const nextLevel = this.levelConfig.find(l => l.min > xp);
        
        return {
            current: config,
            next: nextLevel,
            progress: nextLevel ? ((xp - config.min) / (nextLevel.min - config.min)) * 100 : 100,
            xpToNext: nextLevel ? nextLevel.min - xp : 0
        };
    }

    // 检查连续打�?
    checkStreak() {
        const today = new Date().toISOString().split('T')[0];
        const lastLogin = this.currentUser.lastLogin;
        
        if (lastLogin === today) {
            return; // 今天已登录
        }
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        if (lastLogin === yesterdayStr) {
            // 连续打卡
            this.currentUser.streakDays++;
            this.addXP(this.getStreakBonus(), '连续打卡 +' + this.getStreakBonus() + 'XP');
        } else {
            // 断签，重置
            if (this.currentUser.streakDays > 0) {
                console.log('连续打卡中断，之前连续' + this.currentUser.streakDays + '天');
            }
            this.currentUser.streakDays = 1;
            this.addXP(5, '每日登录 +5XP');
        }
        
        this.currentUser.lastLogin = today;
        this.currentUser.loginHistory.push(today);
        this.save();
    }

    // 获取连续打卡奖励
    getStreakBonus() {
        const streak = this.currentUser.streakDays;
        if (streak >= 100) return 500;
        if (streak >= 60) return 200;
        if (streak >= 30) return 100;
        if (streak >= 14) return 50;
        if (streak >= 7) return 20;
        if (streak >= 4) return 10;
        return 5;
    }

    // 添加经验值
    addXP(amount, reason = '') {
        const oldLevel = this.getCurrentLevelInfo().current;
        this.currentUser.xp += amount;
        const newLevel = this.getCurrentLevelInfo().current;
        
        this.save();
        
        // 显示XP获得动画
        this.showXPPopup(amount, reason);
        
        // 检查是否升级
        if (oldLevel !== newLevel) {
            this.onLevelUp(newLevel);
        }
        
        // 更新导航栏
        this.updateNavDisplay();
        
        return { xp: this.currentUser.xp, leveledUp: oldLevel !== newLevel };
    }

    // 显示XP获得动画
    showXPPopup(amount, reason) {
        const popup = document.createElement('div');
        popup.className = 'xp-popup';
        popup.innerHTML = `
            <div class="xp-popup-text">
                +${amount} XP
                ${reason ? `<div style="font-size:14px;color:#94a3b8">${reason}</div>` : ''}
            </div>
        `;
        
        // 随机位置
        const x = Math.random() * (window.innerWidth - 200) + 100;
        const y = window.innerHeight / 2;
        popup.style.left = x + 'px';
        popup.style.top = y + 'px';
        
        document.body.appendChild(popup);
        
        setTimeout(() => popup.remove(), 2000);
    }

    // 升级回调
    onLevelUp(newLevelInfo) {
        this.currentUser.title = newLevelInfo.title;
        this.save();
        
        // 显示升级弹窗
        const overlay = document.createElement('div');
        overlay.className = 'level-up-overlay active';
        overlay.innerHTML = `
            <div class="level-up-modal">
                <div class="level-up-title">🎉 等级提升!</div>
                <div class="level-up-number">Lv.${this.currentUser.level + 1}</div>
                <div style="font-size:20px;color:${newLevelInfo.color};margin-bottom:20px">
                    ${newLevelInfo.title}
                </div>
                <button class="btn btn-gold" onclick="this.closest('.level-up-overlay').remove()">
                    继续挑战
                </button>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        // 播放升级音效（可选）
        this.playLevelUpSound();
    }

    // 播放升级音效
    playLevelUpSound() {
        // 简单的音效实现
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
        oscillator.frequency.setValueAtTime(1046.50, audioContext.currentTime + 0.3); // C6
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.6);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.6);
    }

    // 记录解题
    recordSolve(problemId, difficulty, isFirstSolve = true) {
        if (!this.currentUser.solvedProblems.includes(problemId)) {
            this.currentUser.solvedProblems.push(problemId);
            this.currentUser.totalSolved++;
            
            // 根据难度给XP
            let xpReward = 0;
            let reason = '';
            
            switch(difficulty) {
                case 'easy':
                    xpReward = 15;
                    reason = '通过简单题';
                    break;
                case 'medium':
                    xpReward = 30;
                    reason = '通过中等题';
                    break;
                case 'hard':
                    xpReward = 60;
                    reason = '通过困难题';
                    break;
                case 'expert':
                case 'boss':
                    xpReward = 100;
                    reason = '通过BOSS题';
                    break;
            }
            
            if (isFirstSolve) {
                this.addXP(xpReward, `${reason} +${xpReward}XP`);
            } else {
                this.addXP(3, '复习巩固 +3XP');
            }
            
            this.save();
            return true;
        }
        return false;
    }

    // 检查题目是否已解决
    hasSolved(problemId) {
        return this.currentUser.solvedProblems.includes(problemId);
    }

    // 更新导航栏显示
    updateNavDisplay() {
        const xpElement = document.querySelector('.nav-xp');
        const streakElement = document.querySelector('.nav-streak');
        const levelElement = document.querySelector('.nav-level');
        
        if (xpElement) {
            xpElement.textContent = this.currentUser.xp;
        }
        if (streakElement) {
            streakElement.textContent = this.currentUser.streakDays + '天';
        }
        if (levelElement) {
            levelElement.textContent = 'Lv.' + this.currentUser.level;
        }
    }

    // 保存到localStorage
    save() {
        localStorage.setItem('algolearn_user', JSON.stringify(this.currentUser));
    }

    // 获取用户数据
    getUser() {
        return this.currentUser;
    }

    // 注册用户
    register(username, email, password) {
        // 检查是否已存在
        const users = JSON.parse(localStorage.getItem('algolearn_users') || '[]');
        if (users.find(u => u.email === email)) {
            return { success: false, message: '该邮箱已注册' };
        }
        if (users.find(u => u.username === username)) {
            return { success: false, message: '用户名已存在' };
        }
        
        const newUser = {
            ...this.createDefaultUser(),
            id: 'user_' + Date.now(),
            username,
            email,
            passwordHash: this.hashPassword(password)
        };
        
        users.push(newUser);
        localStorage.setItem('algolearn_users', JSON.stringify(users));
        
        // 自动登录
        this.currentUser = newUser;
        this.save();
        
        return { success: true, user: newUser };
    }

    // 登录
    login(email, password) {
        const users = JSON.parse(localStorage.getItem('algolearn_users') || '[]');
        const user = users.find(u => u.email === email && u.passwordHash === this.hashPassword(password));
        
        if (user) {
            this.currentUser = { ...user, lastLogin: new Date().toISOString().split('T')[0] };
            this.save();
            return { success: true, user: this.currentUser };
        }
        
        return { success: false, message: '邮箱或密码错误' };
    }

    // 简单密码哈希（实际项目中使用更安全的算法）
    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return 'hash_' + Math.abs(hash);
    }

    // 登出
    logout() {
        this.currentUser = this.createDefaultUser();
        this.save();
        window.location.href = 'login.html';
    }

    // 导出用户数据
    exportData() {
        return JSON.stringify(this.currentUser, null, 2);
    }

    // 导入用户数据
    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            this.currentUser = { ...this.createDefaultUser(), ...data };
            this.save();
            return { success: true };
        } catch (e) {
            return { success: false, message: '数据格式错误' };
        }
    }
}

// 创建全局实例
const userSystem = new UserSystem();

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UserSystem;
}
