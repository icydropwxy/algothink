/**
 * 犀燃社区 - 核心功能模块
 * Product Manager: 确保交互完整性与数据持久化
 */

// ==================== 数据存储管理 ====================
const CommunityDB = {
    // 初始化默认数据
    init() {
        if (!localStorage.getItem('community_posts')) {
            const defaultPosts = [
                {
                    id: 1,
                    author: '张小明',
                    avatar: '张',
                    company: '字节跳动',
                    title: '字节跳动算法岗面经分享：从笔试到HR面的完整流程',
                    excerpt: '刚刚结束字节跳动的算法岗面试，一共4轮技术面+1轮HR面。整体体验非常好，面试官都很专业...',
                    category: 'interview',
                    categoryName: '面试经验',
                    time: Date.now() - 2 * 60 * 60 * 1000,
                    views: 1234,
                    comments: 89,
                    likes: 156,
                    isHot: true
                },
                {
                    id: 2,
                    author: '李算法',
                    avatar: '李',
                    company: '阿里巴巴',
                    title: '推荐系统中多目标优化的实践经验',
                    excerpt: '在推荐系统中，我们经常需要同时优化多个目标，比如点击率和留存率...',
                    category: 'tech',
                    categoryName: '技术问答',
                    time: Date.now() - 5 * 60 * 60 * 1000,
                    views: 892,
                    comments: 67,
                    likes: 234,
                    isHot: true
                },
                {
                    id: 3,
                    author: '王面试',
                    avatar: '王',
                    company: '腾讯',
                    title: '腾讯算法岗工作体验：技术氛围、晋升通道和薪资待遇',
                    excerpt: '入职腾讯算法岗已经2年了，想分享一下真实的工作体验...',
                    category: 'company',
                    categoryName: '公司评价',
                    time: Date.now() - 24 * 60 * 60 * 1000,
                    views: 2456,
                    comments: 123,
                    likes: 445,
                    isHot: false
                },
                {
                    id: 4,
                    author: '陈学习',
                    avatar: '陈',
                    company: '学生',
                    title: '算法学习路线推荐：从LeetCode到深度学习',
                    excerpt: '作为一个研二的学生，最近在准备算法岗的实习...',
                    category: 'study',
                    categoryName: '学习交流',
                    time: Date.now() - 2 * 24 * 60 * 60 * 1000,
                    views: 3678,
                    comments: 89,
                    likes: 567,
                    isHot: false
                },
                {
                    id: 5,
                    author: '刘薪资',
                    avatar: '刘',
                    company: '美团',
                    title: '2025年算法工程师薪资爆料：美团P7年薪总包多少？',
                    excerpt: '最近拿到了美团的P7 offer，想和大家分享一下薪资结构...',
                    category: 'salary',
                    categoryName: '薪资讨论',
                    time: Date.now() - 3 * 24 * 60 * 60 * 1000,
                    views: 5432,
                    comments: 234,
                    likes: 892,
                    isHot: true
                },
                {
                    id: 6,
                    author: '赵大模型',
                    avatar: '赵',
                    company: 'OpenAI',
                    title: 'GPT-5即将发布，算法工程师应该如何应对？',
                    excerpt: '大模型正在改变整个AI行业的格局。作为算法工程师...',
                    category: 'news',
                    categoryName: '行业动态',
                    time: Date.now() - 4 * 24 * 60 * 60 * 1000,
                    views: 8234,
                    comments: 456,
                    likes: 1234,
                    isHot: true
                }
            ];
            localStorage.setItem('community_posts', JSON.stringify(defaultPosts));
        }
        
        if (!localStorage.getItem('community_user_actions')) {
            localStorage.setItem('community_user_actions', JSON.stringify({
                likedPosts: [],
                collectedPosts: [],
                likedComments: []
            }));
        }
        
        if (!localStorage.getItem('community_comments')) {
            const defaultComments = {
                1: [
                    { id: 101, author: '李算法', avatar: '李', content: '感谢分享！请问第四道图论题具体是什么类型？', time: Date.now() - 1 * 60 * 60 * 1000, likes: 24 },
                    { id: 102, author: '王面试', avatar: '王', content: '很详细的分享！请问HR面后多久收到的offer？', time: Date.now() - 2 * 60 * 60 * 1000, likes: 18 },
                    { id: 103, author: '陈学习', avatar: '陈', content: '作为一个正在准备面试的学生，这篇面经太及时了！', time: Date.now() - 3 * 60 * 60 * 1000, likes: 32 }
                ]
            };
            localStorage.setItem('community_comments', JSON.stringify(defaultComments));
        }
    },

    // 获取所有帖子
    getPosts() {
        return JSON.parse(localStorage.getItem('community_posts') || '[]');
    },

    // 保存帖子
    savePosts(posts) {
        localStorage.setItem('community_posts', JSON.stringify(posts));
    },

    // 获取用户行为
    getUserActions() {
        return JSON.parse(localStorage.getItem('community_user_actions') || '{}');
    },

    // 保存用户行为
    saveUserActions(actions) {
        localStorage.setItem('community_user_actions', JSON.stringify(actions));
    },

    // 获取评论
    getComments(postId) {
        const allComments = JSON.parse(localStorage.getItem('community_comments') || '{}');
        return allComments[postId] || [];
    },

    // 保存评论
    saveComments(postId, comments) {
        const allComments = JSON.parse(localStorage.getItem('community_comments') || '{}');
        allComments[postId] = comments;
        localStorage.setItem('community_comments', JSON.stringify(allComments));
    },

    // 添加新帖子
    addPost(post) {
        const posts = this.getPosts();
        post.id = Date.now();
        post.time = Date.now();
        post.views = 0;
        post.comments = 0;
        post.likes = 0;
        posts.unshift(post);
        this.savePosts(posts);
        return post;
    },

    // 添加评论
    addComment(postId, comment) {
        const comments = this.getComments(postId);
        comment.id = Date.now();
        comment.time = Date.now();
        comment.likes = 0;
        comments.push(comment);
        this.saveComments(postId, comments);
        
        // 更新帖子评论数
        const posts = this.getPosts();
        const post = posts.find(p => p.id == postId);
        if (post) {
            post.comments = comments.length;
            this.savePosts(posts);
        }
        return comment;
    },

    // 点赞/取消点赞帖子
    togglePostLike(postId) {
        const actions = this.getUserActions();
        const posts = this.getPosts();
        const post = posts.find(p => p.id == postId);
        
        if (!actions.likedPosts) actions.likedPosts = [];
        
        const index = actions.likedPosts.indexOf(postId);
        if (index > -1) {
            // 取消点赞
            actions.likedPosts.splice(index, 1);
            if (post) post.likes--;
        } else {
            // 点赞
            actions.likedPosts.push(postId);
            if (post) post.likes++;
        }
        
        this.saveUserActions(actions);
        this.savePosts(posts);
        return { liked: index === -1, likes: post ? post.likes : 0 };
    },

    // 收藏/取消收藏帖子
    togglePostCollect(postId) {
        const actions = this.getUserActions();
        if (!actions.collectedPosts) actions.collectedPosts = [];
        
        const index = actions.collectedPosts.indexOf(postId);
        if (index > -1) {
            actions.collectedPosts.splice(index, 1);
        } else {
            actions.collectedPosts.push(postId);
        }
        
        this.saveUserActions(actions);
        return { collected: index === -1 };
    },

    // 点赞/取消点赞评论
    toggleCommentLike(commentId) {
        const actions = this.getUserActions();
        if (!actions.likedComments) actions.likedComments = [];
        
        const index = actions.likedComments.indexOf(commentId);
        const allComments = JSON.parse(localStorage.getItem('community_comments') || '{}');
        
        // 找到评论
        let comment = null;
        for (const postId in allComments) {
            const found = allComments[postId].find(c => c.id == commentId);
            if (found) {
                comment = found;
                break;
            }
        }
        
        if (index > -1) {
            actions.likedComments.splice(index, 1);
            if (comment) comment.likes--;
        } else {
            actions.likedComments.push(commentId);
            if (comment) comment.likes++;
        }
        
        this.saveUserActions(actions);
        localStorage.setItem('community_comments', JSON.stringify(allComments));
        return { liked: index === -1, likes: comment ? comment.likes : 0 };
    },

    // 检查是否已点赞帖子
    isPostLiked(postId) {
        const actions = this.getUserActions();
        return actions.likedPosts && actions.likedPosts.includes(postId);
    },

    // 检查是否已收藏帖子
    isPostCollected(postId) {
        const actions = this.getUserActions();
        return actions.collectedPosts && actions.collectedPosts.includes(postId);
    },

    // 检查是否已点赞评论
    isCommentLiked(commentId) {
        const actions = this.getUserActions();
        return actions.likedComments && actions.likedComments.includes(commentId);
    }
};

// ==================== 时间格式化 ====================
function formatTime(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    
    const minute = 60 * 1000;
    const hour = 60 * minute;
    const day = 24 * hour;
    
    if (diff < minute) return '刚刚';
    if (diff < hour) return Math.floor(diff / minute) + '分钟前';
    if (diff < day) return Math.floor(diff / hour) + '小时前';
    if (diff < 7 * day) return Math.floor(diff / day) + '天前';
    
    const date = new Date(timestamp);
    return `${date.getMonth() + 1}月${date.getDate()}日`;
}

// ==================== 社区首页功能 ====================
const CommunityHome = {
    currentTab: 'hot',
    currentCategory: 'all',

    init() {
        CommunityDB.init();
        this.bindEvents();
        this.renderPosts();
        this.updateHeroStats();
    },

    bindEvents() {
        // Tab切换
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                const tabMap = {
                    '🔥 热门': 'hot',
                    '🆕 最新': 'new',
                    '💬 精华': '精华',
                    '❓ 待回答': 'unanswered',
                    '🏷️ 我的关注': 'following'
                };
                this.currentTab = tabMap[e.target.textContent] || 'hot';
                
                // 检查是否登录（有用户行为数据视为已登录）
                if (this.currentTab === 'following') {
                    const actions = CommunityDB.getUserActions();
                    const collectedPosts = actions.collectedPosts || [];
                    if (collectedPosts.length === 0) {
                        this.showEmptyState('还没有收藏任何帖子，快去浏览收藏感兴趣的内容吧～');
                        return;
                    }
                }
                
                this.renderPosts();
            });
        });

        // 分类筛选
        document.querySelectorAll('.category-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.category-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                
                const categoryMap = {
                    '📊 全部话题': 'all',
                    '💼 面试经验': 'interview',
                    '🏢 公司评价': 'company',
                    '💰 薪资讨论': 'salary',
                    '📚 学习交流': 'study',
                    '🔧 技术问答': 'tech',
                    '📰 行业动态': 'news',
                    '🎯 职场发展': 'career'
                };
                
                const text = item.querySelector('span').textContent;
                this.currentCategory = categoryMap[text] || 'all';
                this.renderPosts();
            });
        });

        // 快速操作按钮
        const newPostBtn = document.querySelector('.action-btn.primary');
        if (newPostBtn) {
            newPostBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showNewPostModal();
            });
        }
    },

    showEmptyState(message) {
        const container = document.querySelector('.discussion-list');
        if (container) {
            container.innerHTML = `
                <div style="text-align:center;padding:60px 20px;color:#94a3b8;">
                    <div style="font-size:48px;margin-bottom:16px;">📭</div>
                    <p>${message}</p>
                </div>
            `;
        }
    },

    renderPosts() {
        let posts = CommunityDB.getPosts();
        
        // 分类筛选
        if (this.currentCategory !== 'all') {
            posts = posts.filter(p => p.category === this.currentCategory);
            if (posts.length === 0) {
                const categoryNames = {
                    interview: '面试经验',
                    company: '公司评价', 
                    salary: '薪资讨论',
                    study: '学习交流',
                    tech: '技术问答',
                    news: '行业动态',
                    career: '职场发展'
                };
                this.showEmptyState(`暂无${categoryNames[this.currentCategory]}类帖子，来做第一个发帖人吧～`);
                return;
            }
        }
        
        // Tab筛选
        switch (this.currentTab) {
            case 'hot':
                posts.sort((a, b) => b.views - a.views);
                break;
            case 'new':
                posts.sort((a, b) => b.time - a.time);
                break;
            case '精华': {
                posts = posts.filter(p => p.likes > 100);
                if (posts.length === 0) {
                    this.showEmptyState('暂无精华帖子，点赞数超过100的帖子会显示在这里');
                    return;
                }
                break;
            }
            case 'following': {
                const actions = CommunityDB.getUserActions();
                const collectedIds = actions.collectedPosts || [];
                posts = posts.filter(p => collectedIds.includes(p.id));
                posts.sort((a, b) => b.time - a.time);
                break;
            }
            case 'unanswered': {
                posts = posts.filter(p => p.comments === 0);
                if (posts.length === 0) {
                    this.showEmptyState('没有待回答的帖子，大家都得到了帮助～');
                    return;
                }
                posts.sort((a, b) => b.time - a.time);
                break;
            }
        }
        
        const container = document.querySelector('.discussion-list');
        if (!container) return;
        
        container.innerHTML = posts.map(post => this.createPostHTML(post)).join('');
        
        // 绑定互动事件
        this.bindPostActions();
    },

    createPostHTML(post) {
        const isLiked = CommunityDB.isPostLiked(post.id);
        const isCollected = CommunityDB.isPostCollected(post.id);
        
        return `
            <article class="discussion-card" data-id="${post.id}">
                <div class="discussion-header">
                    <div class="author-avatar">${post.avatar}</div>
                    <div class="author-info">
                        <div class="author-name">${post.author}</div>
                        <div class="post-meta">${formatTime(post.time)} · ${post.company}</div>
                    </div>
                    <span class="topic-tag">${post.categoryName}</span>
                </div>
                <h3 class="discussion-title" onclick="location.href='discussion.html?id=${post.id}'">${post.title}</h3>
                <p class="discussion-excerpt" onclick="location.href='discussion.html?id=${post.id}'">${post.excerpt}</p>
                <div class="discussion-footer">
                    <span class="stat-item ${post.isHot ? 'hot' : ''}">${post.isHot ? '🔥' : '👁️'} ${post.views} 浏览</span>
                    <span class="stat-item">💬 ${post.comments} 回复</span>
                    <span class="stat-item like-btn ${isLiked ? 'liked' : ''}" data-id="${post.id}">
                        ${isLiked ? '❤️' : '👍'} ${post.likes} 赞
                    </span>
                    <span class="stat-item collect-btn ${isCollected ? 'collected' : ''}" data-id="${post.id}">
                        ${isCollected ? '⭐' : '☆'} 收藏
                    </span>
                </div>
            </article>
        `;
    },

    bindPostActions() {
        // 点赞
        document.querySelectorAll('.like-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const postId = parseInt(btn.dataset.id);
                const result = CommunityDB.togglePostLike(postId);
                btn.innerHTML = `${result.liked ? '❤️' : '👍'} ${result.likes} 赞`;
                btn.classList.toggle('liked', result.liked);
                Toast.show(result.liked ? '点赞成功！' : '已取消点赞');
            });
        });

        // 收藏
        document.querySelectorAll('.collect-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const postId = parseInt(btn.dataset.id);
                const result = CommunityDB.togglePostCollect(postId);
                btn.innerHTML = `${result.collected ? '⭐' : '☆'} 收藏`;
                btn.classList.toggle('collected', result.collected);
                Toast.show(result.collected ? '收藏成功！' : '已取消收藏');
            });
        });
    },

    updateHeroStats() {
        const posts = CommunityDB.getPosts();
        const totalPosts = posts.length;
        const totalComments = posts.reduce((sum, p) => sum + p.comments, 0);
        const activeUsers = new Set(posts.map(p => p.author)).size + 100;
        
        const statValues = document.querySelectorAll('.hero-stat-value');
        if (statValues.length >= 3) {
            statValues[0].textContent = totalPosts.toLocaleString();
            statValues[1].textContent = activeUsers.toLocaleString();
            statValues[2].textContent = totalComments.toLocaleString();
        }
    },

    showNewPostModal() {
        // 创建发帖模态框
        const modal = document.createElement('div');
        modal.className = 'post-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h3>✏️ 发起讨论</h3>
                    <button class="modal-close">×</button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label>话题分类</label>
                        <select id="post-category">
                            <option value="interview">💼 面试经验</option>
                            <option value="company">🏢 公司评价</option>
                            <option value="salary">💰 薪资讨论</option>
                            <option value="study">📚 学习交流</option>
                            <option value="tech">🔧 技术问答</option>
                            <option value="news">📰 行业动态</option>
                            <option value="career">🎯 职场发展</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>标题</label>
                        <input type="text" id="post-title" placeholder="请输入标题，简洁明了">
                    </div>
                    <div class="form-group">
                        <label>内容</label>
                        <textarea id="post-content" rows="6" placeholder="分享你的想法、经验或问题..."></textarea>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="this.closest('.post-modal').remove()">取消</button>
                    <button class="btn-primary" id="submit-post">发布</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // 添加样式
        const style = document.createElement('style');
        style.textContent = `
            .post-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0,0,0,0.5);
            }
            .modal-content {
                position: relative;
                background: white;
                border-radius: 16px;
                width: 90%;
                max-width: 600px;
                max-height: 90vh;
                overflow: hidden;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            }
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px 24px;
                border-bottom: 1px solid #e2e8f0;
            }
            .modal-header h3 { margin: 0; font-size: 18px; }
            .modal-close {
                background: none;
                border: none;
                font-size: 24px;
                cursor: pointer;
                color: #64748b;
            }
            .modal-body {
                padding: 24px;
                overflow-y: auto;
                max-height: 60vh;
            }
            .modal-footer {
                display: flex;
                justify-content: flex-end;
                gap: 12px;
                padding: 16px 24px;
                border-top: 1px solid #e2e8f0;
                background: #f8fafc;
            }
            .form-group {
                margin-bottom: 20px;
            }
            .form-group label {
                display: block;
                margin-bottom: 8px;
                font-weight: 500;
                color: #374151;
            }
            .form-group input,
            .form-group select,
            .form-group textarea {
                width: 100%;
                padding: 12px;
                border: 1px solid #e2e8f0;
                border-radius: 8px;
                font-size: 14px;
            }
            .form-group textarea {
                resize: vertical;
            }
            .btn-secondary {
                padding: 10px 20px;
                border: 1px solid #e2e8f0;
                background: white;
                border-radius: 8px;
                cursor: pointer;
            }
            .btn-primary {
                padding: 10px 24px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
            }
            .liked { color: #ef4444 !important; }
            .collected { color: #f59e0b !important; }
        `;
        document.head.appendChild(style);
        
        // 关闭事件
        modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
        modal.querySelector('.modal-overlay').addEventListener('click', () => modal.remove());
        
        // 提交事件
        document.getElementById('submit-post').addEventListener('click', () => {
            const category = document.getElementById('post-category').value;
            const title = document.getElementById('post-title').value.trim();
            const content = document.getElementById('post-content').value.trim();
            
            if (!title || !content) {
                alert('请填写标题和内容');
                return;
            }
            
            const categoryNames = {
                interview: '面试经验',
                company: '公司评价',
                salary: '薪资讨论',
                study: '学习交流',
                tech: '技术问答',
                news: '行业动态',
                career: '职场发展'
            };
            
            const newPost = CommunityDB.addPost({
                author: '我',
                avatar: '我',
                company: '访客',
                title: title,
                excerpt: content.substring(0, 100) + (content.length > 100 ? '...' : ''),
                content: content,
                category: category,
                categoryName: categoryNames[category],
                isHot: false
            });
            
            modal.remove();
            this.renderPosts();
            this.updateHeroStats();
            
            // 跳转到详情页
            location.href = `discussion.html?id=${newPost.id}`;
        });
    }
};

// ==================== 讨论详情页功能 ====================
const DiscussionDetail = {
    postId: null,

    init() {
        CommunityDB.init();
        this.postId = new URLSearchParams(location.search).get('id');
        
        if (!this.postId) {
            location.href = 'index.html';
            return;
        }
        
        this.postId = parseInt(this.postId);
        this.loadPost();
        this.loadComments();
        this.bindEvents();
    },

    loadPost() {
        const posts = CommunityDB.getPosts();
        const post = posts.find(p => p.id == this.postId);
        
        if (!post) {
            alert('帖子不存在');
            location.href = 'index.html';
            return;
        }
        
        // 增加浏览量
        post.views++;
        CommunityDB.savePosts(posts);
        
        // 更新页面内容
        document.querySelector('.author-name').textContent = post.author;
        document.querySelector('.author-avatar').textContent = post.avatar;
        document.querySelector('.post-meta').textContent = `${formatTime(post.time)} · ${post.company}`;
        document.querySelector('.topic-tag').textContent = post.categoryName;
        document.querySelector('.discussion-title').textContent = post.title;
        
        // 更新面包屑
        const breadcrumbLinks = document.querySelectorAll('.breadcrumb a');
        if (breadcrumbLinks.length >= 3) {
            breadcrumbLinks[2].textContent = post.categoryName;
        }
        
        // 如果有完整内容则更新（新发布的帖子）
        if (post.content) {
            const contentDiv = document.querySelector('.discussion-content');
            if (contentDiv) {
                // 将内容按段落分割，过滤空段落，并添加样式
                const paragraphs = post.content
                    .split('\n')
                    .filter(p => p.trim())
                    .map(p => `<p style="margin-bottom: 16px; line-height: 1.8;">${this.escapeHtml(p)}</p>`)
                    .join('');
                contentDiv.innerHTML = paragraphs || '<p style="color: #94a3b8;">暂无内容</p>';
            }
        }
        
        // 更新互动按钮
        const isLiked = CommunityDB.isPostLiked(this.postId);
        const isCollected = CommunityDB.isPostCollected(this.postId);
        
        const likeBtn = document.querySelector('.action-btn.primary');
        if (likeBtn) {
            likeBtn.innerHTML = `${isLiked ? '❤️' : '👍'} 赞同 (${post.likes})`;
            likeBtn.classList.toggle('liked', isLiked);
        }
        
        const collectBtn = document.querySelectorAll('.action-btn')[2];
        if (collectBtn) {
            collectBtn.innerHTML = `${isCollected ? '⭐' : '☆'} ${isCollected ? '已收藏' : '收藏'}`;
            collectBtn.classList.toggle('collected', isCollected);
        }
        
        document.querySelectorAll('.action-btn')[1].textContent = `💬 评论 (${post.comments})`;
        document.querySelector('.comments-title').textContent = `${post.comments} 条评论`;
    },

    loadComments() {
        const comments = CommunityDB.getComments(this.postId);
        const container = document.querySelector('.comment-list');
        if (!container) return;
        
        if (comments.length === 0) {
            container.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:40px;">暂无评论，快来抢沙发吧～</p>';
            return;
        }
        
        container.innerHTML = comments.map(comment => this.createCommentHTML(comment)).join('');
        this.bindCommentActions();
    },

    createCommentHTML(comment) {
        const isLiked = CommunityDB.isCommentLiked(comment.id);
        // 处理评论内容的换行符
        const formattedContent = this.escapeHtml(comment.content)
            .replace(/\n/g, '<br>')
            .replace(/  /g, '&nbsp;&nbsp;');
        return `
            <div class="comment-item" data-id="${comment.id}">
                <div class="comment-avatar">${comment.avatar}</div>
                <div class="comment-content">
                    <div class="comment-header">
                        <span class="comment-author">${comment.author}</span>
                        <span class="comment-time">${formatTime(comment.time)}</span>
                    </div>
                    <p class="comment-text" style="line-height: 1.7; margin: 8px 0;">${formattedContent}</p>
                    <div class="comment-actions">
                        <span class="comment-action like-comment ${isLiked ? 'liked' : ''}">
                            ${isLiked ? '❤️' : '👍'} ${comment.likes}
                        </span>
                        <span class="comment-action">回复</span>
                    </div>
                </div>
            </div>
        `;
    },
    
    // HTML转义
    escapeHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    bindEvents() {
        // 点赞
        const likeBtn = document.querySelector('.action-btn.primary');
        if (likeBtn) {
            likeBtn.addEventListener('click', () => {
                const result = CommunityDB.togglePostLike(this.postId);
                likeBtn.innerHTML = `${result.liked ? '❤️' : '👍'} 赞同 (${result.likes})`;
                likeBtn.classList.toggle('liked', result.liked);
                Toast.show(result.liked ? '点赞成功！' : '已取消点赞');
            });
        }

        // 收藏
        const collectBtn = document.querySelectorAll('.action-btn')[2];
        if (collectBtn) {
            collectBtn.addEventListener('click', () => {
                const result = CommunityDB.togglePostCollect(this.postId);
                collectBtn.innerHTML = `${result.collected ? '⭐' : '☆'} ${result.collected ? '已收藏' : '收藏'}`;
                collectBtn.classList.toggle('collected', result.collected);
                Toast.show(result.collected ? '收藏成功！' : '已取消收藏');
            });
        }

        // 分享
        const shareBtn = document.querySelectorAll('.action-btn')[3];
        if (shareBtn) {
            shareBtn.addEventListener('click', () => {
                if (navigator.share) {
                    navigator.share({
                        title: document.querySelector('.discussion-title').textContent,
                        url: location.href
                    });
                } else {
                    // 复制链接到剪贴板
                    navigator.clipboard.writeText(location.href).then(() => {
                        const original = shareBtn.innerHTML;
                        shareBtn.innerHTML = '✅ 已复制';
                        setTimeout(() => {
                            shareBtn.innerHTML = original;
                        }, 2000);
                    });
                }
            });
        }

        // 发布评论
        const submitBtn = document.querySelector('.comment-submit');
        const textarea = document.querySelector('.comment-textarea');
        
        if (submitBtn && textarea) {
            submitBtn.addEventListener('click', () => {
                const content = textarea.value.trim();
                if (!content) {
                    alert('请输入评论内容');
                    return;
                }
                
                const newComment = CommunityDB.addComment(this.postId, {
                    author: '我',
                    avatar: '我',
                    content: content
                });
                
                textarea.value = '';
                this.loadComments();
                this.updateCommentCount();
                Toast.show('评论发布成功！');
            });
        }

        // 排序切换
        document.querySelectorAll('.sort-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                
                let comments = CommunityDB.getComments(this.postId);
                if (e.target.textContent === '最新') {
                    comments.sort((a, b) => b.time - a.time);
                } else {
                    comments.sort((a, b) => b.likes - a.likes);
                }
                
                // 临时排序展示
                const container = document.querySelector('.comment-list');
                container.innerHTML = comments.map(c => this.createCommentHTML(c)).join('');
                this.bindCommentActions();
            });
        });
    },

    bindCommentActions() {
        document.querySelectorAll('.like-comment').forEach(btn => {
            btn.addEventListener('click', () => {
                const commentId = parseInt(btn.closest('.comment-item').dataset.id);
                const result = CommunityDB.toggleCommentLike(commentId);
                btn.innerHTML = `${result.liked ? '❤️' : '👍'} ${result.likes}`;
                btn.classList.toggle('liked', result.liked);
                Toast.show(result.liked ? '点赞成功！' : '已取消点赞');
            });
        });
    },

    updateCommentCount() {
        const posts = CommunityDB.getPosts();
        const post = posts.find(p => p.id == this.postId);
        if (post) {
            document.querySelector('.comments-title').textContent = `${post.comments} 条评论`;
            document.querySelectorAll('.action-btn')[1].textContent = `💬 评论 (${post.comments})`;
        }
    },

    // HTML转义，防止XSS攻击
    escapeHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// ==================== Toast提示 ====================
const Toast = {
    show(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        // 样式
        toast.style.cssText = `
            position: fixed;
            top: 80px;
            left: 50%;
            transform: translateX(-50%);
            padding: 12px 24px;
            background: ${type === 'success' ? '#22c55e' : '#ef4444'};
            color: white;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            z-index: 10001;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: toastIn 0.3s ease;
        `;
        
        // 添加动画样式
        if (!document.getElementById('toast-style')) {
            const style = document.createElement('style');
            style.id = 'toast-style';
            style.textContent = `
                @keyframes toastIn {
                    from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
                    to { opacity: 1; transform: translateX(-50%) translateY(0); }
                }
                @keyframes toastOut {
                    from { opacity: 1; transform: translateX(-50%) translateY(0); }
                    to { opacity: 0; transform: translateX(-50%) translateY(-20px); }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(toast);
        
        // 3秒后移除
        setTimeout(() => {
            toast.style.animation = 'toastOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};

// ==================== 调试功能 ====================
// 在控制台输入 CommunityDebug.reset() 可重置所有数据
const CommunityDebug = {
    reset() {
        localStorage.removeItem('community_posts');
        localStorage.removeItem('community_user_actions');
        localStorage.removeItem('community_comments');
        location.reload();
    },
    
    // 查看当前数据
    inspect() {
        return {
            posts: CommunityDB.getPosts(),
            userActions: CommunityDB.getUserActions(),
            comments: JSON.parse(localStorage.getItem('community_comments') || '{}')
        };
    },
    
    // 添加测试数据
    seed() {
        CommunityDB.init();
        console.log('✅ 测试数据已加载');
    }
};

// 暴露到全局作用域以便调试
window.CommunityDebug = CommunityDebug;

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    // 根据页面类型初始化
    if (document.querySelector('.discussion-list')) {
        CommunityHome.init();
    }
    if (document.querySelector('.comments-section')) {
        DiscussionDetail.init();
    }
    
    console.log('🚀 犀燃社区已加载');
    console.log('💡 提示：在控制台输入 CommunityDebug.inspect() 查看数据');
});
