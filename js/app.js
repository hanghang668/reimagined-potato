document.addEventListener('DOMContentLoaded', function() {
    initCartSidebar();
    initTabs();
    initSearch();
    initProductFilters();
    initAddPetModal();
    initPostModal();
    initVetChat();
    initAdminNav();
});

function initCartSidebar() {
    const cartBtn = document.getElementById('cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCart = document.getElementById('close-cart');
    const overlay = document.getElementById('overlay');

    if (cartBtn && cartSidebar) {
        cartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            cartSidebar.classList.add('active');
            overlay.classList.add('active');
        });
    }

    if (closeCart) {
        closeCart.addEventListener('click', function() {
            cartSidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }

    if (overlay) {
        overlay.addEventListener('click', function() {
            cartSidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.getElementById('add-pet-modal')?.classList.remove('active');
            document.getElementById('post-modal')?.classList.remove('active');
            document.getElementById('vet-chat-modal')?.classList.remove('active');
        });
    }
}

function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(tabId)?.classList.add('active');
        });
    });
}

function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            performSearch(searchInput?.value);
        });
    }
}

function performSearch(query) {
    if (query.trim()) {
        alert(`搜索: ${query}`);
    }
}

function initProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });

    const sortButtons = document.querySelectorAll('.sort-btn');
    
    sortButtons.forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.sort-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function initAddPetModal() {
    const addPetBtn = document.querySelector('.add-pet-btn');
    const addPetModal = document.getElementById('add-pet-modal');
    const closeAddPet = document.getElementById('close-add-pet');
    const cancelAddPet = document.getElementById('cancel-add-pet');
    const submitAddPet = document.getElementById('submit-add-pet');

    if (addPetBtn && addPetModal) {
        addPetBtn.addEventListener('click', function() {
            addPetModal.classList.add('active');
            document.getElementById('overlay')?.classList.add('active');
        });
    }

    const closeModal = () => {
        addPetModal.classList.remove('active');
        document.getElementById('overlay')?.classList.remove('active');
    };

    if (closeAddPet) closeAddPet.addEventListener('click', closeModal);
    if (cancelAddPet) cancelAddPet.addEventListener('click', closeModal);

    if (submitAddPet) {
        submitAddPet.addEventListener('click', function() {
            alert('宠物添加成功！');
            closeModal();
        });
    }
}

function initPostModal() {
    const newPostBtn = document.querySelector('.new-post-btn');
    const postModal = document.getElementById('post-modal');
    const closePostModal = document.getElementById('close-post-modal');
    const cancelPost = document.getElementById('cancel-post');
    const submitPost = document.getElementById('submit-post');

    if (newPostBtn && postModal) {
        newPostBtn.addEventListener('click', function() {
            postModal.classList.add('active');
            document.getElementById('overlay')?.classList.add('active');
        });
    }

    const closeModal = () => {
        postModal.classList.remove('active');
        document.getElementById('overlay')?.classList.remove('active');
    };

    if (closePostModal) closePostModal.addEventListener('click', closeModal);
    if (cancelPost) cancelPost.addEventListener('click', closeModal);

    if (submitPost) {
        submitPost.addEventListener('click', function() {
            alert('动态发布成功！');
            closeModal();
        });
    }
}

function initVetChat() {
    const vetChatBtn = document.getElementById('vet-chat-btn');
    const vetChatModal = document.getElementById('vet-chat-modal');
    const closeVetChat = document.getElementById('close-vet-chat');
    const sendBtn = document.querySelector('.send-btn');
    const chatInput = document.querySelector('.chat-input input');

    if (vetChatBtn && vetChatModal) {
        vetChatBtn.addEventListener('click', function() {
            vetChatModal.classList.add('active');
            document.getElementById('overlay')?.classList.add('active');
        });
    }

    const closeModal = () => {
        vetChatModal.classList.remove('active');
        document.getElementById('overlay')?.classList.remove('active');
    };

    if (closeVetChat) closeVetChat.addEventListener('click', closeModal);

    if (sendBtn && chatInput) {
        sendBtn.addEventListener('click', function() {
            const message = chatInput.value.trim();
            if (message) {
                alert(`发送消息: ${message}`);
                chatInput.value = '';
            }
        });

        chatInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                sendBtn.click();
            }
        });
    }
}

function initAdminNav() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function openProductDetail(productId) {
    window.location.href = `product-detail.html?id=${productId}`;
}

document.querySelectorAll('.add-cart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        alert('商品已加入购物车！');
    });
});

document.querySelectorAll('.sku-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const parent = this.parentElement;
        parent.querySelectorAll('.sku-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const qtyElement = this.parentElement.querySelector('.qty, .qty-value');
        if (qtyElement) {
            let current = parseInt(qtyElement.textContent);
            if (this.textContent === '+') {
                qtyElement.textContent = current + 1;
            } else if (current > 1) {
                qtyElement.textContent = current - 1;
            }
        }
    });
});