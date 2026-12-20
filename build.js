<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>UYÊN COFFEE POS PRO</title>
    <script src="https://www.gstatic.com/firebasejs/9.15.0/firebase-app-compat.js"></script>
    <script src="https://www.gstatic.com/firebasejs/9.15.0/firebase-database-compat.js"></script>
    <style>
        :root {
            --primary: #5d3fd3;
            --primary-gradient: #5d3fd3;
            --success: #28a745;
            --success-gradient: #28a745;
            --danger: #dc3545;
            --danger-gradient: #dc3545;
            --dark: #2c3e50;
            --bg: #f8f9fa;
            --warning: #cca352;
            --glass-bg: #ffffff;
            --glass-border: #e0e0e0;
            --shadow-soft: none;
        }
        * { box-sizing: border-box; font-family: 'Segoe UI', system-ui, sans-serif; -webkit-tap-highlight-color: transparent; }

        body {
            user-select: none; -webkit-user-select: none; -ms-user-select: none;
            margin: 0;
            background: var(--bg);
            height: 100vh; height: 100dvh; display: flex; flex-direction: column; overflow: hidden;
        }

        .navbar {
            position: relative; z-index: 1000000;
            background: #ffffff;
            padding: 12px 15px; display: flex; justify-content: space-between; align-items: center;
            border-bottom: 1px solid #ddd; flex-shrink: 0;
        }

        .nav-item { padding: 10px 16px; cursor: pointer; border-radius: 8px; font-size: 12px; font-weight: bold; background: #f0f0f0; border: none; }
        .nav-item.active { background: var(--primary); color: white; }

        .tab-content { display: none; flex: 1; overflow: hidden; position: relative; padding-bottom: 60px; }
        .tab-content.active { display: flex; }

        .tables-grid { flex: 1; display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 12px; padding: 15px; overflow-y: auto; align-content: start; }

        .order-container { display: flex; width: 100%; height: 100%; background: #ffffff; overflow: hidden; }

        .menu-container-flex { width: 55%; display: flex; background: #f4f6f8; overflow: hidden; }
        .category-sidebar { width: 85px; background: #ffffff; border-right: 1px solid #ddd; overflow-y: auto; display: flex; flex-direction: column; flex-shrink: 0; }
        .cat-btn { padding: 15px 5px; text-align: center; font-size: 12px; font-weight: bold; border-bottom: 1px solid #eee; cursor: pointer; color: var(--dark); transition: 0.2s; }
        .cat-btn.active { background: var(--primary); color: white; }
        .menu-part-items { flex: 1; overflow-y: auto; padding: 12px; scroll-behavior: smooth; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-content: start; }
        .cat-header { grid-column: 1 / -1; font-weight: bold; color: var(--dark); margin: 10px 0 5px 0; border-bottom: 2px solid var(--primary); padding-bottom: 5px; font-size: 15px; text-transform: uppercase; }

        .bill-part { width: 45%; display: flex; flex-direction: column; border-left: 1px solid #ddd; height: 100%; background: #ffffff; }
        .bill-items-area { flex: 1; overflow-y: auto; background: transparent; scroll-behavior: smooth; padding: 5px; }

        .pos-controls { padding: 12px; background: #f9f9f9; border-top: 1px solid #ddd; display: flex; flex-direction: column; gap: 8px; flex-shrink: 0; }

        .table-card {
            background: #ffffff; height: 105px;
            border: 1px solid var(--dark); border-radius: 8px;
            display: flex; flex-direction: column; align-items: center; justify-content: center;
            font-weight: bold; font-size: 11px; order: 2; cursor: pointer;
            color: var(--dark);
        }
        .table-card:active { transform: scale(0.95); }
        .table-card.status-red { border: 2px solid #dc3545; background: #ffb8c0; order: 1; }
        .table-card.status-green { border: 2px solid #28a745; background: #b8e6c1; order: 1; }

        .table-timer { font-size: 10px; margin-top: 2px; }

        .menu-item {
            background: #ffffff;
            border: 1px solid #c8d6e5;
            padding: 12px 8px;
            border-radius: 10px;
            text-align: center;
            font-weight: bold;
            font-size: 13px;
            cursor: pointer;
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 72px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.03);
            user-select: none;
            -webkit-user-select: none;
            transition: all 0.15s ease;
        }
        .menu-item * { pointer-events: none; }
        .menu-item:active { transform: scale(0.95); background: var(--primary); color: white; border-color: var(--primary); }
        .menu-item:active * { color: white !important; }
        .menu-item.sold-out { background: #e9ecef; border-color: #ced4da; color: #6c757d; cursor: not-allowed; }
        .menu-item.sold-out:active { transform: none; background: #e9ecef; color: #6c757d; }

        body.customer-mode .navbar,
        body.customer-mode .tab-content,
        body.customer-mode .mobile-bottom-nav { display: none !important; }
        #customerView { display: none; flex: 1; min-height: 0; flex-direction: column; background: #f8f9fa; }
        body.customer-mode #customerView { display: flex; }
        .customer-header { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:12px 16px; background:white; border-bottom:1px solid #e5e7eb; }
        .customer-header h1 { margin:0; color:var(--primary); font-size:18px; }
        .customer-header button { padding:9px 13px; border:0; border-radius:9px; background:var(--dark); color:white; font-weight:bold; font-size:12px; }
        .customer-order-content { display:flex; flex:1; min-height:0; overflow:hidden; }
        .customer-category-list { display:flex; flex:0 0 82px; width:82px; flex-direction:column; overflow-x:hidden; overflow-y:auto; overscroll-behavior:contain; -webkit-overflow-scrolling:touch; padding:0; border-right:1px solid #e5e7eb; background:white; }
        .customer-category-btn { flex:0 0 auto; width:100%; min-height:54px; padding:9px 5px; border:0; border-bottom:1px solid #eee; border-radius:0; background:white; color:var(--dark); font-weight:bold; font-size:11px; overflow-wrap:anywhere; }
        .customer-category-btn.active { background:var(--primary); color:white; }
        .customer-menu-grid { flex:1; min-width:0; min-height:0; display:grid; grid-template-columns:repeat(auto-fill, minmax(170px, 1fr)); grid-auto-rows:max-content; gap:12px; padding:12px 14px 110px; overflow-x:hidden; overflow-y:auto; overscroll-behavior:contain; -webkit-overflow-scrolling:touch; align-content:start; }
        .customer-menu-category-heading { grid-column:1/-1; margin:4px 0 0; padding:8px 2px 4px; border-bottom:1px solid #e5e7eb; color:var(--dark); font-size:15px; }
        .customer-menu-card { display:flex; min-width:0; flex-direction:column; overflow:hidden; border:1px solid #e5e7eb; border-radius:14px; background:white; box-shadow:0 3px 12px rgba(32,38,60,.05); }
        .customer-menu-image { display:block; width:100%; aspect-ratio:1.2; object-fit:cover; background:#f1f3f5; }
        .customer-menu-image-placeholder { display:grid; width:100%; aspect-ratio:1.2; place-items:center; background:#f1f3f5; color:#98a1ad; font-size:38px; }
        .customer-menu-info { display:flex; flex:1; flex-direction:column; align-items:stretch; padding:10px; }
        .customer-menu-info h3 { margin:0 0 5px; color:var(--dark); font-size:14px; }
        .customer-menu-info small { color:#718096; font-size:11px; }
        .customer-menu-price { margin-top:7px; color:var(--primary); font-size:14px; font-weight:800; }
        .customer-menu-add { width:100%; margin-top:auto; padding:9px; border:0; border-radius:8px; background:var(--primary); color:white; font-weight:bold; }
        .customer-menu-add:disabled { background:#adb5bd; }
        .customer-order-queue-badge { display:none; align-items:center; justify-content:center; min-width:20px; height:20px; margin-left:5px; padding:0 6px; border-radius:999px; background:#dc3545; color:white; font-size:11px; font-weight:800; line-height:1; }
        .customer-cart-bar { position:fixed; z-index:100; right:0; bottom:0; left:0; display:none; align-items:center; justify-content:space-between; gap:10px; padding:12px 16px calc(12px + env(safe-area-inset-bottom)); border-top:1px solid #e5e7eb; background:white; box-shadow:0 -4px 16px rgba(0,0,0,.08); }
        body.customer-mode .customer-cart-bar.has-items { display:flex; }
        .customer-cart-bar strong { display:block; color:var(--dark); }
        .customer-cart-bar small { color:#718096; }
        .customer-cart-bar button { padding:12px 16px; border:0; border-radius:10px; background:var(--primary); color:white; font-weight:bold; }
        .customer-cart-list { max-height:40vh; overflow-y:auto; margin:14px 0; }
        .customer-cart-row { display:flex; justify-content:space-between; gap:10px; padding:10px 0; border-bottom:1px solid #eee; font-size:13px; }
        .customer-cart-row button { width:30px; height:30px; border:1px solid #ddd; border-radius:8px; background:white; color:var(--dark); font-size:18px; }

        .bill-row { padding: 12px; border-bottom: 1px dashed rgba(0,0,0,0.1); display: flex; flex-direction: column; font-size: 13px; background: white; margin-bottom: 5px; border-radius: 8px; }
        .item-not-done { color: var(--danger); font-weight: bold; }

        .modal-overlay { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 100000; align-items: center; justify-content: center; padding: 20px; }
        .modal { background: #ffffff; width: 100%; max-width: 350px; border-radius: 12px; padding: 25px; max-height: 85vh; overflow-y: auto; border: 1px solid #ddd; }

        .admin-section { background: #ffffff; padding: 18px; border-radius: 12px; margin-bottom: 18px; border: 1px solid #ddd; }
        .app-page-shell { flex: 1; width: 100%; max-width: 1280px; min-height: 0; margin: 0 auto; padding: 24px 28px; overflow-y: auto; }
        .app-screen { display: none; }
        .app-screen.active { display: block; }
        .app-page-header { display: flex; align-items: center; gap: 12px; margin: 4px 0 18px; }
        .app-page-header h2 { margin: 0; color: var(--dark); font-size: 20px; }
        .app-page-header p { margin: 3px 0 0; color: #718096; font-size: 12px; }
        .app-back-btn { flex: 0 0 auto; width: 42px; height: 42px; border: 0; border-radius: 12px; background: #ede9fe; color: var(--primary); font-size: 20px; font-weight: 800; }
        .app-home-card { display: flex; align-items: center; gap: 14px; width: 100%; padding: 15px; margin: 0 0 11px; border: 1px solid #e6e8f0; border-radius: 16px; background: #fff; text-align: left; box-shadow: 0 4px 16px rgba(32, 38, 60, .04); }
        .app-home-card > span:nth-child(2) { flex: 1; min-width: 0; }
        .app-home-icon { display: grid; flex: 0 0 46px; width: 46px; height: 46px; place-items: center; border-radius: 14px; background: #f1efff; font-size: 22px; }
        .app-home-card b { display: block; color: var(--dark); font-size: 15px; }
        .app-home-card small { display: block; margin-top: 4px; color: #718096; font-size: 12px; line-height: 1.4; }
        .app-home-arrow { margin-left: auto; color: #9aa3b2; font-size: 22px; }
        .bill-history-card { background: #f9f9f9; padding: 15px; border-radius: 8px; border-left: 5px solid var(--primary); margin-bottom: 12px; font-size: 13px; border-right: 1px solid #ddd; border-top: 1px solid #ddd; border-bottom: 1px solid #ddd; }
        .shift-log-card { background: #f9f9f9; padding: 15px; border-radius: 8px; border-left: 5px solid var(--dark); margin-bottom: 12px; font-size: 13px; border-right: 1px solid #ddd; border-top: 1px solid #ddd; border-bottom: 1px solid #ddd; }
        .revenue-total-card { padding: 20px; margin-bottom: 12px; border-radius: 18px; background: var(--primary-gradient); color: #fff; box-shadow: 0 8px 20px rgba(100, 80, 190, .18); }
        .revenue-total-card small { display: block; opacity: .9; font-size: 12px; font-weight: 700; }
        .revenue-total-card strong { display: block; margin: 8px 0 4px; font-size: 28px; line-height: 1.2; overflow-wrap: anywhere; }
        .revenue-total-card span { font-size: 12px; opacity: .9; }
        .revenue-breakdown-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-bottom: 18px; }
        .revenue-breakdown-card { padding: 15px; border: 1px solid #e8eaf1; border-radius: 14px; background: #fff; }
        .revenue-breakdown-card small { display: block; color: #718096; font-size: 11px; font-weight: 700; }
        .revenue-breakdown-card strong { display: block; margin-top: 6px; color: var(--dark); font-size: 17px; overflow-wrap: anywhere; }
        .revenue-filter-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
        .history-entry-card { padding: 13px; margin-bottom: 10px; border: 1px solid #e5e7ef; border-left: 4px solid var(--danger); border-radius: 12px; background: #fff; font-size: 12px; }
        .history-entry-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 8px; }
        .history-entry-delete, .history-delete-all { flex: 0 0 auto; border: 0; border-radius: 8px; background: var(--danger); color: #fff; padding: 8px 11px; font-size: 11px; font-weight: 800; }
        .history-delete-all { background: var(--danger-gradient); }

        .opt-btn { background: #fff; border: 1px solid #ddd; padding: 12px; border-radius: 10px; font-weight: bold; cursor: pointer; }
        .opt-btn.active { background: var(--primary); color: white; border: none; }

        .qr-image-display { width: 100%; max-width: 200px; margin: 15px auto; display: none; border-radius: 10px; }
        .detail-item { display: flex; justify-content: space-between; font-size: 12px; color: #555; margin-top: 4px; border-bottom: 1px dotted #ddd; padding-bottom: 4px; }

        #authOverlay { background: #f4f7f6; display: none; flex-direction: column; z-index: 999999; }
        .auth-container { background: #ffffff; padding: 30px 22px; border-radius: 16px; width: 100%; max-width: 350px; text-align: center; border: 1px solid #ddd; box-shadow: 0 4px 15px rgba(0,0,0,0.05); }
        .auth-tabs { display: flex; margin-bottom: 20px; background: #eef2f5; border-radius: 10px; padding: 4px; gap: 4px; }
        .auth-tab-btn { flex: 1; padding: 10px 0; border: none; background: transparent; font-weight: bold; font-size: 14px; border-radius: 8px; cursor: pointer; color: #666; transition: all 0.2s; }
        .auth-tab-btn.active { background: white; color: var(--primary); box-shadow: 0 2px 6px rgba(0,0,0,0.08); }
        .auth-input { width: 100%; padding: 14px; margin-bottom: 12px; border: 1px solid #ddd; border-radius: 10px; font-size: 14px; outline: none; background: #f9f9f9; box-sizing: border-box; }
        .auth-input:focus { border-color: var(--primary); background: #fff; }
        .dev-item { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px dashed #ddd; font-size: 13px; }

        .task-card { background: white; padding: 15px; border-radius: 8px; margin-bottom: 10px; display: flex; align-items: center; justify-content: space-between; border: 1px solid #ddd; }
        .task-text { font-size: 14px; transition: all 0.2s; }
        .task-important { color: var(--danger) !important; font-weight: bold; }
        .task-done-text { text-decoration: line-through; color: #aaa !important; font-weight: normal !important; }

        .mobile-bottom-nav { display: flex; position: fixed; bottom: 0; left: 0; width: 100%; height: 65px; background: #ffffff; border-top: 1px solid #ddd; z-index: 9999; padding-bottom: env(safe-area-inset-bottom); }
        .m-btn { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 12px; color: #888; font-weight: bold; cursor: pointer; position: relative; }
        .m-btn.active { color: var(--primary); background: #f4f6f8; }
        .m-btn.active::after { content: ''; position: absolute; top: 0; left: 20%; width: 60%; height: 3px; background: var(--primary); border-radius: 0 0 3px 3px; }

        button { cursor: pointer; }
        button:active { transform: scale(0.97); }

        @media (min-width: 769px) {
            .mobile-bottom-nav { left: 50%; width: min(360px, calc(100% - 32px)); height: 56px; transform: translateX(-50%); border: 1px solid #e1e4eb; border-bottom: 0; border-radius: 16px 16px 0 0; box-shadow: 0 -4px 18px rgba(30, 40, 60, .06); }
            .tab-content { padding-bottom: 56px; }
            .app-page-header { margin-bottom: 22px; }
            .app-page-header h2 { font-size: 25px; }
            .app-page-header p { font-size: 13px; }
            .admin-section { padding: 22px; }
            #adminScreen-home.app-screen.active,
            #storeScreen-home.app-screen.active { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; align-content: start; }
            #adminScreen-home .app-page-header,
            #storeScreen-home .app-page-header,
            #storeScreen-home > .admin-section { grid-column: 1 / -1; }
            #adminScreen-home .app-home-card,
            #storeScreen-home .app-home-card { min-height: 100px; margin: 0; }
            #adminScreen-devices,
            #adminScreen-editHistory,
            #adminScreen-qr,
            #storeScreen-bills,
            #storeScreen-menu,
            #storeScreen-customerMenu,
            #storeScreen-printer { max-width: 900px; margin: 0 auto; }
            #adminScreen-revenue.app-screen.active { display: grid; grid-template-columns: minmax(280px, .9fr) minmax(0, 1.3fr); gap: 16px; align-content: start; }
            #adminScreen-revenue .app-page-header,
            #adminScreen-revenue .revenue-history-section { grid-column: 1 / -1; }
            #adminScreen-revenue .revenue-date-section { grid-column: 1; grid-row: 2 / span 2; margin: 0; }
            #adminScreen-revenue .revenue-total-card { grid-column: 2; grid-row: 2; margin: 0; }
            #adminScreen-revenue .revenue-breakdown-grid { grid-column: 2; grid-row: 3; margin: 0; }
            #adminScreen-revenue .revenue-history-section { margin: 0; }
            #shiftLogsList { max-height: 60vh !important; }
        }

        @media (min-width: 1100px) {
            #adminScreen-home.app-screen.active { grid-template-columns: repeat(4, minmax(0, 1fr)); }
            #storeScreen-home.app-screen.active { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }

        @media (max-width: 768px) {
            .app-page-shell { max-width: none; padding: 14px 12px 24px; }
            .admin-section { padding: 16px; margin-bottom: 14px; }
            .app-page-header { margin-bottom: 16px; }
            .app-page-header h2 { font-size: 19px; }
            .app-home-card { min-height: 76px; padding: 13px; gap: 12px; }
            .revenue-total-card { padding: 18px; }
            .revenue-total-card strong { font-size: clamp(23px, 7vw, 30px); }
            #shiftLogsList { max-height: 55vh !important; }
            .menu-container-flex { width: 60%; }
            .bill-part { width: 40%; }
            .category-sidebar { width: 60px; }
            .cat-btn { padding: 12px 2px; font-size: 10px; word-break: break-word; }
            .menu-part-items { grid-template-columns: repeat(2, 1fr); gap: 8px; padding: 6px; }
            .menu-item { padding: 10px 5px; font-size: 12px; min-height: 68px; }
            .cat-header { font-size: 13px; margin: 5px 0; }
            #lblTable { font-size: 12px !important; }
            #lblTotal { font-size: 15px !important; }
            .customer-category-list { flex-basis:66px; width:66px; }
            .customer-category-btn { min-height:48px; padding:8px 3px; font-size:10px; }
            .customer-menu-grid { grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; padding:8px 8px 110px; }
            .customer-menu-info { padding:8px; }
            .customer-menu-info h3 { font-size:13px; }
            .bill-row { font-size: 11px; padding: 8px 5px; }
            .pos-controls { display: flex; flex-direction: column; padding: 8px; gap: 6px; }
            .pos-controls button { padding: 12px; font-size: 11px !important; margin: 0; }
        }

        @media (max-width: 520px) {
            .navbar { gap: 6px; padding: 8px 10px; }
            .navbar > div:first-child { flex-shrink: 0; white-space: nowrap; font-size: clamp(12px, 3.8vw, 15px) !important; letter-spacing: .3px !important; }
            .navbar > div:last-child { min-width: 0; gap: 4px !important; }
            .nav-item { padding: 8px 7px; font-size: 10px; white-space: nowrap; }
            #connectionStatusIndicator { gap: 4px !important; padding: 7px !important; }
            #connText { font-size: 9px !important; }
        }

        @media (max-width: 360px) {
            .navbar > div:first-child { font-size: 12px !important; }
            #connectionStatusIndicator { min-width: 23px; padding: 7px !important; }
            #connText { display: none; }
            .nav-item { padding: 7px 5px; font-size: 9px; }
        }
    </style>
</head>
<body class="customer-mode">

<div id="customerView">
    <div class="customer-header">
        <h1>UYÊN COFFEE</h1>
        <button type="button" onclick="showStaffLogin()">NHÂN VIÊN</button>
    </div>
    <div class="customer-order-content">
        <div id="customerCategoryList" class="customer-category-list"></div>
        <div id="customerMenuGrid" class="customer-menu-grid" onscroll="updateCustomerCategoryFromScroll()"><div style="grid-column:1/-1; padding:40px 12px; text-align:center; color:#718096;">Đang tải menu...</div></div>
    </div>
    <div id="customerCartBar" class="customer-cart-bar">
        <div><strong id="customerCartCount">0 món</strong><small id="customerCartTotal">0đ</small></div>
        <button type="button" onclick="openCustomerCheckout()">XEM ĐƠN / GỬI</button>
    </div>
</div>

<div id="authOverlay" class="modal-overlay">
    <div class="auth-container">
        <button type="button" onclick="returnToCustomerMenu()" style="display:block; margin:0 0 12px auto; border:0; background:transparent; color:#718096; font-weight:bold;">← Menu khách</button>
        <div style="font-size: 32px; margin-bottom: 5px;">☕</div>
        <h2 style="color: var(--primary); margin: 0 0 15px 0; font-weight: 800; font-size: 20px; letter-spacing: 0.5px;">UYÊN COFFEE</h2>

        <div class="auth-tabs">
            <button id="authTabLogin" class="auth-tab-btn active" onclick="switchAuthTab('login')">Đăng nhập</button>
            <button id="authTabRegister" class="auth-tab-btn" onclick="switchAuthTab('register')">Đăng ký</button>
        </div>

        <form id="formLogin" onsubmit="event.preventDefault(); handleLogin();">
            <p style="font-size: 13px; color: gray; margin-top: 0; margin-bottom: 15px;">Nhập số điện thoại và mật khẩu để vào ca.</p>
            <input type="tel" id="loginPhone" class="auth-input" placeholder="Số điện thoại" autocomplete="username">
            <input type="password" id="loginPass" class="auth-input" placeholder="Mật khẩu" autocomplete="current-password">
            <button type="submit" style="width: 100%; background: var(--primary-gradient); color: white; padding: 14px; border: none; border-radius: 10px; font-weight: bold; font-size: 15px; cursor: pointer; margin-top: 5px;">ĐĂNG NHẬP VÀ VÀO CA</button>
        </form>

        <form id="formRegister" style="display: none;" onsubmit="event.preventDefault(); handleRegister();">
            <p style="font-size: 13px; color: gray; margin-top: 0; margin-bottom: 15px;">Tạo tài khoản nhân viên mới cho thiết bị.</p>
            <input type="tel" id="regPhone" class="auth-input" placeholder="Số điện thoại" autocomplete="tel">
            <input type="password" id="regPass" class="auth-input" placeholder="Mật khẩu" autocomplete="new-password">
            <input type="text" id="regName" class="auth-input" placeholder="Tên nhân viên (VD: Lan Anh)" autocomplete="name">
            <input type="number" id="regCode" class="auth-input" placeholder="Mã đăng ký (do quản lý cấp)" oninput="if(this.value.length > 5) this.value = this.value.slice(0,5);">
            <button type="submit" style="width: 100%; background: var(--primary-gradient); color: white; padding: 14px; border: none; border-radius: 10px; font-weight: bold; font-size: 15px; cursor: pointer; margin-top: 5px;">ĐĂNG KÝ VÀ VÀO CA</button>
        </form>
    </div>
</div>

<div class="navbar">
    <div style="font-weight: 900; color: var(--primary); font-size: 18px; letter-spacing: 1px;">UYÊN COFFEE</div>
    <div style="display:flex; gap:8px; align-items: center;">
        <div id="connectionStatusIndicator" class="nav-item" style="background: #f1f3f5; color: #495057; display: flex; align-items: center; gap: 6px; cursor: default; border: 1px solid #ced4da; padding: 8px 12px;">
            <span id="connDot" style="width: 9px; height: 9px; background: #ffc107; border-radius: 50%; display: inline-block;"></span>
            <span id="connText" style="font-size: 11px; font-weight: bold;">Kết nối...</span>
        </div>
        <button class="nav-item" onclick="showTab('tasks')">📋 VIỆC</button>
        <button id="btnAdminNav" class="nav-item" onclick="accessAdmin()" style="display: none;">⚙️ QUẢN LÝ</button>
    </div>
</div>

<div id="tab-tables" class="tab-content active" style="flex-direction: column;">
    <div id="table-subtabs" style="display: flex; background: #ffffff; border-bottom: 1px solid #ddd; flex-shrink: 0;">
        <button id="subtab-btn-tables" onclick="switchTableSubTab('tables')" style="flex:1; padding: 12px; border: none; background: transparent; font-weight: bold; font-size: 13px; cursor: pointer; border-bottom: 3px solid var(--primary); color: var(--primary);">🪑 Tất cả bàn</button>
        <button id="subtab-btn-bills" onclick="switchTableSubTab('bills')" style="flex:1; padding: 12px; border: none; background: transparent; font-weight: bold; font-size: 13px; cursor: pointer; color: #666;">🧾 Hóa đơn chưa thanh toán</button>
        <button id="subtab-btn-customerOrders" onclick="switchTableSubTab('customerOrders')" style="flex:1; padding: 12px; border: none; background: transparent; font-weight: bold; font-size: 13px; cursor: pointer; color: #666;">🔔 Khách đợi <span id="customerOrderQueueBadge" class="customer-order-queue-badge" aria-hidden="true">0</span></button>
    </div>

    <div id="list-tables" class="tables-grid"></div>
    <div id="customerOrdersList" style="display:none; flex:1; overflow-y:auto; padding:14px;"></div>

    <div id="table-order-view" class="order-container" style="display: none; flex-direction: column;">
        <div id="order-top-header" style="background: var(--primary); color: white; padding: 12px 15px; display: flex; align-items: center; justify-content: space-between; font-weight: bold; font-size: 16px;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <button onclick="closeTableOrderView()" style="background: transparent; color: white; border: none; font-size: 18px; cursor: pointer; padding: 0 5px;">←</button>
                <span id="orderHeaderTitle">BÀN 1 - MENU</span>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
                <button onclick="deleteActiveTableBill()" style="background: rgba(220, 53, 69, 0.25); color: #fff; border: 1px solid rgba(255,255,255,0.4); padding: 4px 8px; border-radius: 6px; font-size: 14px; font-weight: bold; cursor: pointer; display: flex; align-items: center; gap: 3px;" title="Xóa bill">🗑️</button>
                <button onclick="printTempBill()" style="background: rgba(255,255,255,0.2); color: white; border: 1px solid rgba(255,255,255,0.4); padding: 4px 8px; border-radius: 6px; font-size: 14px; font-weight: bold; cursor: pointer; display: flex; align-items: center; gap: 3px;" title="In tạm tính">🖨️</button>
                <button onclick="openMoveTable()" style="background: rgba(255,255,255,0.2); color: white; border: 1px solid rgba(255,255,255,0.4); padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: bold;">CHUYỂN</button>
                <span style="font-size: 18px; cursor: pointer;" onclick="toggleOrderSubView()">⇆</span>
            </div>
        </div>

        <div id="order-summary-bar" style="background: #2c3e50; color: white; padding: 10px 15px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #1a252f;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <div style="background: var(--primary); width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px;">🛒</div>
                <div>
                    <div id="lblTableSummary" style="font-size: 13px; font-weight: bold;">BÀN 1 (0 món)</div>
                    <div id="lblTotalSummary" style="color: #f39c12; font-weight: bold; font-size: 14px;">0đ</div>
                </div>
            </div>
            <button id="btnToggleOrderView" onclick="toggleOrderSubView()" style="background: transparent; color: white; border: none; font-size: 13px; font-weight: bold; cursor: pointer;">Xem đơn &gt;</button>
        </div>

        <div style="display: flex; flex: 1; overflow: hidden; position: relative;">
            <div id="menu-section-flex" class="menu-container-flex" style="width: 100%;">
                <div id="category-sidebar" class="category-sidebar"></div>
                <div id="list-menu" class="menu-part-items"></div>
            </div>

            <div id="bill-section-part" class="bill-part" style="width: 100%; display: none;">
                <div id="billItems" class="bill-items-area"></div>
                <div class="pos-controls">
                    <div style="display: flex; gap: 6px; width: 100%;">
                        <button onclick="handleConfirm()" style="flex: 1; background:var(--danger-gradient); color:white; border:none; padding:12px; border-radius:10px; font-weight:bold; font-size:12px;">XÁC NHẬN</button>
                        <button onclick="setStatus('green')" style="flex: 1; background:var(--success-gradient); color:white; border:none; padding:12px; border-radius:10px; font-weight:bold; font-size:12px;">XONG HẾT</button>
                        <button onclick="deleteActiveTableBill()" style="background:var(--danger); color:white; border:none; padding:12px 14px; border-radius:10px; font-weight:bold; font-size:14px; display:flex; align-items:center; justify-content:center;" title="Xóa bill">🗑️</button>
                    </div>
                    <button onclick="openPayModal()" style="width: 100%; background:var(--dark); color:white; border:none; padding:12px; border-radius:10px; font-weight:bold; font-size: 13px;">THANH TOÁN</button>
                </div>
            </div>
        </div>
    </div>
</div>

<div id="tab-tasks" class="tab-content">
    <div style="padding:15px; width:100%; overflow-y:auto; padding-bottom:100px;">
        <div id="managerTaskArea" style="display: none;">
            <h2 style="color: var(--dark);">📋 Quản Lý Giao Việc</h2>

            <div class="admin-section">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                    <h3 style="margin:0;">Chọn nhân viên:</h3>
                    <button onclick="openTransferTaskModal()" style="background:var(--primary); color:white; border:none; padding:8px 12px; border-radius:8px; font-size:11px; font-weight:bold; cursor:pointer; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">🔄 NHẬN VIỆC TỪ...</button>
                </div>
                <select id="taskEmployeeSelect" onchange="loadTasksForManager()" style="width:100%; padding:14px; border-radius:10px; border:1px solid #ddd; font-weight:bold; outline:none; background: white;"></select>
            </div>

            <div class="admin-section">
                <h3 style="margin-top:0;">Thêm công việc mới</h3>
                <input type="text" id="taskContentInput" placeholder="Nhập tên việc cần làm..." style="width:100%; padding:14px; margin-bottom:12px; border:1px solid #ddd; border-radius:10px; background: white;">

                <select id="taskFrequency" style="width:100%; padding:14px; margin-bottom:12px; border:1px solid #ddd; border-radius:10px; font-weight:bold; background: white;">
                    <option value="0">Tần suất: Một lần (Không lặp lại)</option>
                    <option value="1">Tần suất: Hằng ngày</option>
                    <option value="2">Tần suất: 2 ngày / lần</option>
                    <option value="7">Tần suất: Hàng tuần</option>
                </select>

                <div style="display:flex; align-items:center; gap:8px; margin-bottom:15px; background:rgba(220, 53, 69, 0.05); padding: 10px; border-radius: 8px;">
                    <input type="checkbox" id="taskImportantInput" style="width:20px; height:20px; cursor:pointer;">
                    <label for="taskImportantInput" style="font-size:14px; font-weight:bold; color:var(--danger); cursor:pointer; margin:0;">Việc quan trọng (Luôn đỏ)</label>
                </div>
                <button onclick="addTaskByManager()" style="width:100%; padding:14px; background:var(--primary-gradient); color:white; border:none; border-radius:10px; font-weight:bold; cursor:pointer;">PHÂN VIỆC</button>
            </div>

            <div class="admin-section">
                <h3 style="margin-top:0;">Danh sách công việc đang giao</h3>
                <div id="managerTaskListContainer"></div>
            </div>
        </div>

        <div id="employeeTaskArea" style="display: none;">
            <h2 style="margin-bottom:5px; color: var(--dark);">📋 Công Việc Của Bạn</h2>
            <p style="font-size:13px; color:gray; margin-top:0; margin-bottom:20px;">Tích chọn vào ô vuông bên cạnh khi bạn đã hoàn thành công việc.</p>
            <div id="employeeTaskListContainer"></div>
        </div>
    </div>
</div>

<div id="tab-store" class="tab-content">
    <div class="app-page-shell">
        <div id="storeScreen-home" class="app-screen active">
            <div class="app-page-header">
                <div class="app-home-icon">🏪</div>
                <div><h2>Quản Lý Cửa Hàng</h2><p>Ca làm việc và công cụ cửa hàng</p></div>
            </div>

            <div class="admin-section" id="storeShiftSection">
                <h3 style="margin-top:0;">📦 Trạng Thái Ca Trong Ngày</h3>
                <div id="shiftSummary" style="margin-bottom:15px; padding:15px; background:#f9f9f9; border:1px solid #ddd; border-radius:10px; font-size:14px; line-height: 1.6;">Chưa mở ca</div>
                <button onclick="startShift()" id="btnOpen" style="width:100%;padding:14px;background:var(--success-gradient);color:white;border:none;border-radius:10px;font-weight:bold;">MỞ CA MỚI</button>
                <button onclick="endShift()" id="btnClose" style="width:100%;padding:14px;background:var(--danger-gradient);color:white;border:none;border-radius:10px;display:none;font-weight:bold;">CHỐT CA (ĐÓNG CA)</button>
            </div>

            <button class="app-home-card" onclick="openStoreScreen('bills')">
                <span class="app-home-icon">🧾</span><span><b>Hóa đơn trong ca</b><small>Xem các hóa đơn đã thanh toán trong ca hiện tại</small></span><span class="app-home-arrow">›</span>
            </button>
            <button class="app-home-card" onclick="openStoreScreen('menu')">
                <span class="app-home-icon">☕</span><span><b>Quản lý menu món</b><small>Thêm và cập nhật món trong cửa hàng</small></span><span class="app-home-arrow">›</span>
            </button>
            <button class="app-home-card" onclick="openStoreScreen('customerMenu')">
                <span class="app-home-icon">🖼️</span><span><b>Menu khách (ảnh)</b><small>Gắn ảnh cho món hiển thị trên menu QR</small></span><span class="app-home-arrow">›</span>
            </button>
            <button class="app-home-card" onclick="openStoreScreen('printer')">
                <span class="app-home-icon">🖨️</span><span><b>Cài đặt máy in bếp</b><small>Điều chỉnh in phiếu khi xác nhận đơn</small></span><span class="app-home-arrow">›</span>
            </button>
            <button id="storeOrderHistoryCard" class="app-home-card" onclick="openStoreScreen('orderHistory')" style="display:none;">
                <span class="app-home-icon">📜</span><span><b>Lịch sử order</b><small>Xem và dọn các lượt gửi in đã lưu trên Firebase</small></span><span class="app-home-arrow">›</span>
            </button>
        </div>

        <div id="storeScreen-bills" class="app-screen">
            <div class="app-page-header">
                <button class="app-back-btn" onclick="openStoreScreen('home')" aria-label="Quay lại">‹</button>
                <div><h2>Hóa đơn trong ca</h2><p>Các hóa đơn đã thanh toán trong ca hiện tại</p></div>
            </div>
            <div class="admin-section" id="activeBillSection" style="display:none;">
                <h3 style="margin-top:0;">🧾 Bill Trong Ca Hiện Tại</h3>
                <div id="activeBillsList"></div>
            </div>
        </div>

        <div id="storeScreen-menu" class="app-screen">
            <div class="app-page-header">
                <button class="app-back-btn" onclick="openStoreScreen('home')" aria-label="Quay lại">‹</button>
                <div><h2>Quản lý menu món</h2><p>Thêm món và cập nhật danh sách menu</p></div>
            </div>
            <div class="admin-section">
                <h3 style="margin-top:0;">📝 Quản Lý Menu Món</h3>
                <input id="inCategory" placeholder="Nhóm món (VD: Cà phê, Sinh tố...)" style="width:100%;padding:14px;margin-bottom:8px;border:1px solid #ddd; border-radius: 10px; background: white;">
                <input id="inName" placeholder="Tên món" style="width:100%;padding:14px;margin-bottom:8px;border:1px solid #ddd; border-radius: 10px; background: white;">
                <input id="inPrice" type="number" placeholder="Giá" style="width:100%;padding:14px;margin-bottom:12px;border:1px solid #ddd; border-radius: 10px; background: white;">
                <input id="inCustomerImageUrl" type="url" placeholder="Link ảnh hiển thị menu khách (https://...)" style="width:100%;padding:14px;margin-bottom:12px;border:1px solid #ddd; border-radius:10px; background:white;">
                <div style="display:flex; align-items:center; gap:8px; margin-bottom:12px;">
                    <input type="checkbox" id="inHasHotCold" checked style="width:20px; height:20px; cursor:pointer;">
                    <label for="inHasHotCold" style="font-size:14px; font-weight:bold; cursor:pointer; margin:0;">Có chọn Nóng / Đá</label>
                </div>
                <button onclick="addMenu()" style="width:100%;padding:14px;background:var(--primary-gradient);color:white;border:none;border-radius:10px; font-weight: bold;">THÊM MÓN</button>
                <div id="adminMenu" style="margin-top:15px; max-height:300px; overflow-y:auto; padding-right: 5px;"></div>
            </div>
        </div>

        <div id="storeScreen-customerMenu" class="app-screen">
            <div class="app-page-header">
                <button class="app-back-btn" onclick="openStoreScreen('home')" aria-label="Quay lại">‹</button>
                <div><h2>Menu khách (ảnh)</h2><p>Thêm link ảnh cho món hiển thị khi khách quét QR</p></div>
            </div>
            <div id="customerMenuSettingsList" class="admin-section"></div>
        </div>

        <div id="storeScreen-printer" class="app-screen">
            <div class="app-page-header">
                <button class="app-back-btn" onclick="openStoreScreen('home')" aria-label="Quay lại">‹</button>
                <div><h2>Cài đặt máy in bếp</h2><p>Thiết lập phiếu in khi xác nhận đơn</p></div>
            </div>
            <div class="admin-section" id="printKitchenSettingSection">
                <h3 style="margin-top:0;">🖨️ Cài Đặt In Phiếu Bếp (Xác Nhận Đơn)</h3>
                <p style="font-size:13px; color:#666; margin-top:0; margin-bottom:12px; line-height: 1.5;">
                    Khi <b>BẬT (ON)</b>: Bấm "Xác nhận" sẽ gửi lệnh in món mới về máy in bếp.<br>
                    Khi <b>TẮT (OFF)</b>: Bấm "Xác nhận" chỉ cập nhật món vào hệ thống, không gửi lệnh in về máy in giúp tiết kiệm giấy.
                </p>
                <div style="display:flex; align-items:center; justify-content:space-between; background:#f8f9fa; padding:12px 16px; border-radius:10px; border:1px solid #eee;">
                    <div>
                        <span style="font-weight:bold; font-size:14px; color:var(--dark);">Trạng thái in phiếu order:</span>
                        <div id="kitchenPrintStatusText" style="font-size:12px; font-weight:bold; color:var(--success); margin-top:2px;">ĐANG BẬT IN (ON)</div>
                    </div>
                    <button id="btnToggleKitchenPrint" onclick="toggleKitchenPrint()" style="padding:10px 20px; font-size:14px; font-weight:bold; border:none; border-radius:8px; cursor:pointer; background:var(--success); color:white; transition: all 0.2s ease;">
                        BẬT (ON)
                    </button>
                </div>
            </div>
        </div>
        <div id="storeScreen-orderHistory" class="app-screen">
            <div class="app-page-header">
                <button class="app-back-btn" onclick="openStoreScreen('home')" aria-label="Quay lại">‹</button>
                <div><h2>Lịch sử order</h2><p>Các lượt gửi in đang lưu trong Firebase</p></div>
            </div>
            <div class="admin-section">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:14px;">
                    <div><h3 style="margin:0;">📜 Danh sách lượt gửi in</h3><small id="storeOrderHistoryStatus" style="display:block; margin-top:4px; color:#718096;">Đang tải lịch sử...</small></div>
                    <button id="btnDeleteAllOrders" onclick="deleteAllOrderHistory()" style="background:var(--danger-gradient); color:white; border:none; padding:10px 12px; border-radius:8px; font-size:12px; font-weight:bold; cursor:pointer;">XÓA TẤT CẢ</button>
                </div>
                <div id="storeOrderHistoryList" style="max-height:65vh; overflow-y:auto;"></div>
            </div>
        </div>
        <div class="admin-section" style="margin-top:16px;">
            <button onclick="logoutCurrentAccount()" style="width:100%; padding:14px; background:var(--danger-gradient); color:white; border:none; border-radius:10px; font-weight:bold;">↪ ĐĂNG XUẤT / CHUYỂN TÀI KHOẢN</button>
        </div>
    </div>
</div>

<div id="tab-admin" class="tab-content">
    <div class="app-page-shell">
        <div id="adminScreen-home" class="app-screen active">
            <div class="app-page-header">
                <div class="app-home-icon">⚙️</div>
                <div><h2>Khu Vực Quản Lý</h2><p>Chọn một chức năng để tiếp tục</p></div>
            </div>
            <button class="app-home-card" onclick="openAdminScreen('devices')">
                <span class="app-home-icon">📱</span><span><b>Quản lý thiết bị</b><small>Thiết bị, quyền truy cập và mã đăng ký</small></span><span class="app-home-arrow">›</span>
            </button>
            <button class="app-home-card" onclick="openAdminScreen('revenue')">
                <span class="app-home-icon">📊</span><span><b>Doanh thu & lịch sử ca</b><small>Lọc doanh thu theo ngày và xem ca đã chốt</small></span><span class="app-home-arrow">›</span>
            </button>
            <button class="app-home-card" onclick="openAdminScreen('editHistory')">
                <span class="app-home-icon">📝</span><span><b>Lịch sử sửa / xóa</b><small>Kiểm tra và quản lý nhật ký thao tác hóa đơn</small></span><span class="app-home-arrow">›</span>
            </button>
            <button class="app-home-card" onclick="openAdminScreen('qr')">
                <span class="app-home-icon">🖼️</span><span><b>Tài khoản QR</b><small>Cập nhật liên kết ảnh QR thanh toán</small></span><span class="app-home-arrow">›</span>
            </button>
        </div>

        <div id="adminScreen-devices" class="app-screen">
            <div class="app-page-header">
                <button class="app-back-btn" onclick="openAdminScreen('home')" aria-label="Quay lại">‹</button>
                <div><h2>Quản lý thiết bị</h2><p>Thiết bị và quyền truy cập của nhân viên</p></div>
            </div>
            <div class="admin-section">
                <h3 style="margin-top:0;">📱 Thiết Bị & Quyền</h3>
                <div id="deviceList" style="max-height: 250px; overflow-y: auto; margin-bottom: 15px; padding-right: 5px;"></div>
                <div style="background: rgba(248, 249, 255, 0.8); padding: 20px; border-radius: 12px; border: 1px dashed var(--primary); text-align: center;">
                    <p style="margin: 0 0 8px 0; font-size: 13px; color: #555;">Mã đăng ký cấp cho nhân viên:</p>
                    <b id="displayRegCode" style="font-size: 32px; color: var(--primary); letter-spacing: 6px; text-shadow: 1px 1px 2px rgba(0,0,0,0.1);">-----</b>
                    <div style="margin-top: 15px; display: flex; gap: 10px; justify-content: center;">
                        <button onclick="generateNewCode()" style="flex:1; padding:12px; background:var(--warning); color:white; border:none; border-radius:8px; font-weight:bold; cursor:pointer;">MÃ MỚI</button>
                        <button onclick="copyCode()" style="flex:1; padding:12px; background:var(--dark); color:white; border:none; border-radius:8px; font-weight:bold; cursor:pointer;">SAO CHÉP</button>
                    </div>
                </div>
            </div>
        </div>

        <div id="adminScreen-revenue" class="app-screen">
            <div class="app-page-header">
                <button class="app-back-btn" onclick="openAdminScreen('home')" aria-label="Quay lại">‹</button>
                <div><h2>Doanh thu & lịch sử ca</h2><p>Theo dõi doanh thu trong khoảng ngày đã chọn</p></div>
            </div>
            <div class="admin-section revenue-date-section">
                <h3 style="margin-top:0;">📅 Khoảng thời gian</h3>
                <div class="revenue-filter-grid">
                    <label style="font-size:12px; color:#718096; font-weight:700;">Từ ngày<input type="date" id="dateFrom" onchange="loadShiftLogsData()" style="display:block; width:100%; padding:11px; margin-top:5px; border:1px solid #ddd; border-radius:9px; background:white;"></label>
                    <label style="font-size:12px; color:#718096; font-weight:700;">Đến ngày<input type="date" id="dateTo" onchange="loadShiftLogsData()" style="display:block; width:100%; padding:11px; margin-top:5px; border:1px solid #ddd; border-radius:9px; background:white;"></label>
                </div>
            </div>
            <div class="revenue-total-card">
                <small>TỔNG DOANH THU TRONG KHOẢNG ĐÃ CHỌN</small>
                <strong id="statFiltered">0đ</strong>
                <span id="revenueRangeLabel">Chọn khoảng ngày để xem báo cáo</span>
            </div>
            <div class="revenue-breakdown-grid">
                <div class="revenue-breakdown-card"><small>💵 TIỀN MẶT</small><strong id="statCashFiltered">0đ</strong></div>
                <div class="revenue-breakdown-card"><small>💳 CHUYỂN KHOẢN</small><strong id="statTransferFiltered">0đ</strong></div>
            </div>
            <div class="admin-section revenue-history-section">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:15px;">
                    <div><h3 style="margin:0;">📜 Lịch sử ca đã chốt</h3><small id="shiftLogResultCount" style="display:block; margin-top:4px; color:#718096;">Chọn ngày để tải lịch sử</small></div>
                    <button onclick="exportShiftLogs()" style="background:var(--success); color:white; border:none; padding:10px 15px; border-radius:8px; font-size:12px; font-weight:bold; cursor:pointer;">📥 TẢI EXCEL</button>
                </div>
                <div id="shiftLogsList" style="max-height: 400px; overflow-y: auto; padding-right: 5px;"></div>
            </div>
        </div>

        <div id="adminScreen-editHistory" class="app-screen">
            <div class="app-page-header">
                <button class="app-back-btn" onclick="openAdminScreen('home')" aria-label="Quay lại">‹</button>
                <div><h2>Lịch sử sửa / xóa</h2><p>Nhật ký thay đổi hóa đơn và món trong cửa hàng</p></div>
            </div>
            <div class="admin-section">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:14px;">
                    <div><h3 style="margin:0;">📝 Nhật ký thao tác</h3><small style="display:block; margin-top:4px; color:#718096;">Dữ liệu được tải khi mở trang này</small></div>
                    <button id="btnDeleteAllEditHistory" class="history-delete-all" onclick="deleteAllEditHistory()" style="display:none;">XÓA TẤT CẢ</button>
                </div>
                <div id="editHistoryStatus" style="font-size:12px; color:#718096; margin-bottom:10px;"></div>
                <div id="editHistoryList" style="max-height:60vh; overflow-y:auto;">Đang tải lịch sử...</div>
            </div>
        </div>

        <div id="adminScreen-qr" class="app-screen">
            <div class="app-page-header">
                <button class="app-back-btn" onclick="openAdminScreen('home')" aria-label="Quay lại">‹</button>
                <div><h2>Tài khoản QR</h2><p>Cài đặt liên kết ảnh QR thanh toán</p></div>
            </div>
            <div class="admin-section">
                <h3 style="margin-top:0;">🖼️ Cài Đặt Tài Khoản QR</h3>
                <label style="font-size:12px; font-weight:bold; color:var(--dark);">Link ảnh QR Thanh Toán (Mặc định):</label>
                <input type="text" id="qrUrlInput" placeholder="Link ảnh QR..." style="width:100%;padding:12px;margin-bottom:12px;border:1px solid #ddd; border-radius: 10px; background: white;">
                <button onclick="saveQR()" style="width:100%;padding:14px;background:var(--dark);color:white;border:none;border-radius:10px; font-weight: bold;">LƯU QR</button>
            </div>
        </div>
    </div>
</div>

<div id="transferTaskModal" class="modal-overlay">
    <div class="modal">
        <h3 style="margin-top:0; color: var(--dark);">Nhận việc từ nhân viên khác</h3>
        <p style="font-size: 13px; color: gray;">Toàn bộ công việc của nhân viên được chọn sẽ bị xóa và bốc qua giao cho: <b id="transferTargetName" style="color:var(--primary)">...</b></p>
        <select id="transferSourceSelect" style="width:100%; padding:15px; margin-bottom:20px; border-radius:10px; border:2px solid var(--primary); background:white; font-size:14px; font-weight:bold;"></select>
        <button onclick="executeTaskTransfer()" style="width:100%; background:var(--primary-gradient); color:white; padding:15px; border:none; border-radius:10px; font-weight:bold; margin-bottom: 10px;">XÁC NHẬN CHUYỂN</button>
        <p onclick="closeModal('transferTaskModal')" style="text-align:center; margin-top:5px; color:gray; cursor:pointer; font-weight:bold;">Hủy</p>
    </div>
</div>

<div id="editMenuModal" class="modal-overlay">
    <div class="modal">
        <h3 style="margin-top:0; color: var(--dark);">Sửa thông tin món</h3>
        <input type="hidden" id="editMenuKey">
        <input id="editMenuCategory" placeholder="Nhóm món (VD: Cà phê)" class="auth-input">
        <input id="editMenuName" placeholder="Tên món" class="auth-input">
        <input id="editMenuPrice" type="number" placeholder="Giá" class="auth-input">
        <input id="editMenuImageUrl" type="url" placeholder="Link ảnh menu khách (https://...)" class="auth-input">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:15px;">
            <input type="checkbox" id="editMenuHasHotCold" style="width:20px; height:20px; cursor:pointer;">
            <label for="editMenuHasHotCold" style="font-size:14px; font-weight:bold; cursor:pointer; margin:0;">Có chọn Nóng / Đá</label>
        </div>
        <button onclick="saveEditMenu()" style="width:100%; background:var(--primary-gradient); color:white; padding:15px; border:none; border-radius:10px; font-weight:bold;">LƯU THAY ĐỔI</button>
        <p onclick="closeModal('editMenuModal')" style="text-align:center; margin-top:15px; color:gray; cursor:pointer; font-weight:bold;">Hủy</p>
    </div>
</div>

<div id="payModal" class="modal-overlay">
    <div class="modal">
        <h3 style="margin-top:0; color: var(--dark);">Thanh toán</h3>
        <div style="font-size:22px; margin-bottom:15px; text-align: center;">Tổng: <b id="payTotal" style="color:var(--danger)">0</b></div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:20px;">
            <button id="payCashBtn" class="opt-btn" onclick="setPayMethod('cash')">TIỀN MẶT</button>
            <button id="payTransferBtn" class="opt-btn" onclick="setPayMethod('transfer')">CHUYỂN KHOẢN</button>
        </div>
        <div id="cashSection">
            <input type="number" id="cashIn" placeholder="Khách đưa..." style="width:100%; padding:18px; border:2px solid var(--primary); border-radius:12px; font-size: 16px; background: white;" oninput="calcChange()">
            <div style="margin:20px 0; font-size:20px; text-align: center;">Thối: <b id="cashChange" style="color:var(--success)">0đ</b></div>
        </div>
        <div id="transferSection" style="display:none; text-align:center;">
            <img id="qrDisplay" class="qr-image-display" src="">
        </div>
        <button onclick="handlePay(false)" style="width:100%; background:var(--dark); color:white; padding:14px; border:none; border-radius:12px; font-weight:bold; font-size: 14px; margin-bottom: 8px;">KHÔNG IN HĐ</button>
        <button onclick="handlePay(true)" style="width:100%; background:var(--primary-gradient); color:white; padding:14px; border:none; border-radius:12px; font-weight:bold; font-size: 14px;">IN HĐ</button>
        <p onclick="closeModal('payModal')" style="text-align:center; margin-top:15px; color:gray; cursor:pointer; font-weight: bold;">Hủy</p>
    </div>
</div>

<div id="optModal" class="modal-overlay"><div class="modal"><h3 id="optTitle" style="margin-top:0; color:var(--dark); text-align:center;"></h3><div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:15px;"><button id="optNong" class="opt-btn" onclick="curType='Nóng'; updateOptUI()">NÓNG</button><button id="optDa" class="opt-btn" onclick="curType='Đá'; updateOptUI()">ĐÁ</button></div><input id="optNote" placeholder="Ghi chú..." style="width:100%; padding:15px; border:1px solid #ddd; border-radius:10px; margin-bottom:20px; background:white;"><button onclick="confirmAdd()" style="width:100%; background:var(--primary-gradient); color:white; padding:15px; border:none; border-radius:10px; font-weight:bold;">THÊM VÀO ĐƠN</button><p onclick="closeModal('optModal')" style="text-align:center; margin-top:15px; color:gray; cursor:pointer; font-weight:bold;">Hủy</p></div></div>
<div id="customerOptionsModal" class="modal-overlay"><div class="modal">
    <h3 id="customerOptionTitle" style="margin-top:0; text-align:center; color:var(--dark);"></h3>
    <div id="customerHotColdOptions" style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:14px;">
        <button id="customerHotButton" class="opt-btn" onclick="setCustomerItemType('Nóng')">NÓNG</button>
        <button id="customerColdButton" class="opt-btn active" onclick="setCustomerItemType('Đá')">ĐÁ</button>
    </div>
    <input id="customerItemNote" maxlength="160" placeholder="Ghi chú món (không bắt buộc)" style="width:100%; padding:13px; border:1px solid #ddd; border-radius:10px; margin-bottom:14px; background:white;">
    <button onclick="addCustomerItemToCart()" style="width:100%; background:var(--primary); color:white; padding:13px; border:0; border-radius:10px; font-weight:bold;">THÊM MÓN</button>
    <p onclick="closeModal('customerOptionsModal')" style="text-align:center; margin:14px 0 0; color:gray; cursor:pointer; font-weight:bold;">Hủy</p>
</div></div>
<div id="customerCheckoutModal" class="modal-overlay"><div class="modal">
    <h3 style="margin-top:0; color:var(--dark);">Xác nhận đơn hàng</h3>
    <div id="customerCheckoutItems" class="customer-cart-list"></div>
    <div style="font-weight:bold; margin-bottom:14px;">Tạm tính: <span id="customerCheckoutTotal" style="color:var(--primary);">0đ</span></div>
    <label for="customerTableSelect" style="display:block; margin-bottom:7px; font-size:13px; font-weight:bold;">Chọn số bàn (bắt buộc)</label>
    <select id="customerTableSelect" required style="width:100%; padding:13px; margin-bottom:14px; border:1px solid #ddd; border-radius:10px; background:white;">
        <option value="">-- Chọn bàn --</option>
    </select>
    <button id="customerSubmitOrderButton" onclick="submitCustomerOrder()" style="width:100%; background:var(--primary); color:white; padding:13px; border:0; border-radius:10px; font-weight:bold;">GỬI ĐƠN CHỜ DUYỆT</button>
    <p onclick="closeModal('customerCheckoutModal')" style="text-align:center; margin:14px 0 0; color:gray; cursor:pointer; font-weight:bold;">Quay lại chọn món</p>
</div></div>
<div id="qtyModal" class="modal-overlay"><div class="modal"><h3 style="margin-top:0;">Sửa món</h3><p id="qtyName" style="font-weight:bold; color:var(--primary); font-size:16px; text-align:center;"></p><div style="display:flex; justify-content:center; align-items:center; gap:20px; margin:20px 0;"><button class="opt-btn" style="width:60px; height:60px; font-size:24px; border-radius:15px;" onclick="changeQty(-1)">-</button><b id="qtyVal" style="font-size:35px; width: 40px; text-align:center;">1</b><button class="opt-btn" style="width:60px; height:60px; font-size:24px; border-radius:15px;" onclick="changeQty(1)">+</button></div><input id="editItemNote" placeholder="Thêm ghi chú món..." style="width:100%; padding:14px; border:1px solid #ddd; border-radius:10px; margin-bottom:15px; background:white;"><button onclick="saveItemEdit()" style="width:100%; background:var(--primary-gradient); color:white; padding:15px; border:none; border-radius:10px; font-weight:bold; margin-bottom:12px;">LƯU</button><button id="btnItemDone" onclick="toggleItemDone()" style="width:100%; background:var(--success-gradient); color:white; padding:15px; border:none; border-radius:10px; font-weight:bold;">XONG</button><p onclick="closeModal('qtyModal')" style="text-align:center; margin-top:15px; color:gray; cursor:pointer; font-weight:bold;">Đóng</p></div></div>

<div id="moveTableModal" class="modal-overlay">
    <div class="modal">
        <h3 id="moveModalTitle" style="margin-top:0;">Chuyển / Gộp bàn</h3>
        <p>Thao tác cho bàn <b id="moveFrom">?</b>:</p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:15px;">
            <button id="modeMoveBtn" class="opt-btn active" onclick="setMoveMode('move')">CHUYỂN BÀN</button>
            <button id="modeMergeBtn" class="opt-btn" onclick="setMoveMode('merge')">GỘP BÀN</button>
        </div>

        <select id="selectToTable" style="width:100%; padding:15px; margin-bottom:20px; border-radius:10px; border:2px solid var(--primary); background:white; font-size:15px; font-weight:bold;"></select>

        <button onclick="handleMoveOrMergeTable()" style="width:100%; background:var(--primary-gradient); color:white; padding:15px; border:none; border-radius:10px; font-weight:bold;">XÁC NHẬN</button>
        <p onclick="closeModal('moveTableModal')" style="text-align:center; margin-top:15px; color:gray; cursor:pointer; font-weight:bold;">Hủy</p>
    </div>
</div>

<div id="serveModal" class="modal-overlay">
    <div class="modal" style="text-align:center;">
        <h3 style="margin-top:0;">Báo Bưng Nước Bàn <span id="serveTableId" style="color:var(--danger)"></span></h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:25px;">
            <button onclick="setServeStatus(true)" style="background:var(--danger-gradient); color:white; padding:16px; border:none; border-radius:10px; font-weight:bold; cursor:pointer;">RA MÓN</button>
            <button onclick="setServeStatus(false)" style="background:white; color:black; border:2px solid #ddd; padding:16px; border-radius:10px; font-weight:bold; cursor:pointer;">TRỐNG</button>
        </div>
        <p onclick="closeModal('serveModal')" style="margin-top:20px; color:gray; cursor:pointer; font-weight:bold;">Hủy</p>
    </div>
</div>

<div id="actionReasonModal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="actionReasonTitle">
    <div class="modal">
        <h3 id="actionReasonTitle" style="margin-top:0; color:var(--dark);">Xác nhận thao tác</h3>
        <p id="actionReasonDescription" style="font-size:13px; color:gray;"></p>
        <label for="actionReasonInput" style="display:block; margin-bottom:8px; font-size:13px; font-weight:bold;">Lý do</label>
        <textarea id="actionReasonInput" rows="3" style="width:100%; padding:12px; border:1px solid #ddd; border-radius:10px; resize:vertical; background:white;"></textarea>
        <div id="actionReasonError" role="alert" style="display:none; margin-top:8px; color:var(--danger); font-size:12px; font-weight:bold;">Vui lòng nhập lý do!</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:16px;">
            <button type="button" onclick="closeActionReasonModal()" style="background:#f1f2f6; color:var(--dark); padding:13px; border:none; border-radius:10px; font-weight:bold;">HỦY</button>
            <button id="confirmActionReasonButton" type="button" onclick="confirmActionWithReason()" style="background:var(--danger-gradient); color:white; padding:13px; border:none; border-radius:10px; font-weight:bold;">XÁC NHẬN</button>
        </div>
    </div>
</div>

<div class="mobile-bottom-nav">
    <div class="m-btn active" id="btn-tab-tables" onclick="showTab('tables')">🪑 BÀN</div>
    <div class="m-btn" id="btn-tab-store" onclick="showTab('store')">🏪 CỬA HÀNG</div>
</div>

<script>
    // --- CHỐNG XEM CODE VÀ MỞ DEVELOPER TOOLS ---
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        return false;
    }, true);

    window.addEventListener('keydown', function(e) {
        // F12
        if (e.keyCode === 123 || e.key === 'F12') {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
        // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67 || ['I','J','C','i','j','c'].includes(e.key))) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
        // Ctrl+U (Xem nguồn trang)
        if ((e.ctrlKey || e.metaKey) && (e.keyCode === 85 || e.key === 'u' || e.key === 'U')) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
        // Ctrl+S (Lưu trang)
        if ((e.ctrlKey || e.metaKey) && (e.keyCode === 83 || e.key === 's' || e.key === 'S')) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    }, true);

    const firebaseConfig = {
        apiKey: "AIzaSyCY23UN98357R178ZCxY9BhoTiX3LTzaQ8",
        authDomain: "uyencoffeepos.firebaseapp.com",
        databaseURL: "https://uyencoffeepos-default-rtdb.asia-southeast1.firebasedatabase.app",
        projectId: "uyencoffeepos",
        storageBucket: "uyencoffeepos.firebasestorage.app",
        messagingSenderId: "320504505998",
        appId: "1:320504505998:web:267ba0c6e8a283b4dd8bdf"
    };
    firebase.initializeApp(firebaseConfig);
    const db = firebase.database();

    db.ref('.info/connected').on('value', function(snapshot) {
        const dot = document.getElementById('connDot');
        const text = document.getElementById('connText');
        const indicator = document.getElementById('connectionStatusIndicator');
        if (snapshot.val() === true) {
            if (dot) { dot.style.background = '#28a745'; }
            if (text) { text.innerText = 'Mạng Tốt'; text.style.color = '#28a745'; }
            if (indicator) { indicator.style.borderColor = '#28a745'; indicator.style.background = '#e8f5e9'; }
        } else {
            if (dot) { dot.style.background = '#dc3545'; }
            if (text) { text.innerText = 'Mất Mạng / Yếu'; text.style.color = '#dc3545'; }
            if (indicator) { indicator.style.borderColor = '#dc3545'; indicator.style.background = '#f8d7da'; }
        }
    });

    let currentTab = 'tables';
    let curTable = null, menuData = {}, tablesData = {}, currentShift = null, curType = 'Đá', tempItem = null, editIdx = null, payMethod = 'cash', qrUrl = "";
    let currentMoveMode = 'move';
    let pendingReasonAction = null;
    let pendingReasonActionError = "Lỗi khi xử lý thao tác";
    let reasonActionButtonLabel = "XÁC NHẬN";
    let reasonActionInProgress = false;

    let currentRegCode = "";
    let isAdmin = false;
    let allDevicesData = {};
    let customerOrderQueueData = {};
    let customerOrderQueueRef = null;
    let customerOrderDrafts = {};
    let customerOrderEditSaving = {};
    let customerCart = [];
    let customerPendingMenuKey = null;
    let customerPendingType = 'Đá';
    let customerSelectedCategory = null;
    let staffLoginRequested = false;

    db.ref('settings/regCode').on('value', s => {
        currentRegCode = s.val() || "Chưa có";
        document.getElementById('displayRegCode').innerText = currentRegCode;
    });

    db.ref('devices').on('value', s => {
        allDevicesData = s.val() || {};
        renderDevicesList(allDevicesData);
        checkDeviceAuth(allDevicesData);
        updateTasksViewDropdown();
        updateShiftUI();
        renderActiveBills();
    });

    function switchAuthTab(tab) {
        const tabLogin = document.getElementById('authTabLogin');
        const tabRegister = document.getElementById('authTabRegister');
        const formLogin = document.getElementById('formLogin');
        const formRegister = document.getElementById('formRegister');

        if (tab === 'login') {
            tabLogin.classList.add('active');
            tabRegister.classList.remove('active');
            formLogin.style.display = 'block';
            formRegister.style.display = 'none';
        } else {
            tabRegister.classList.add('active');
            tabLogin.classList.remove('active');
            formRegister.style.display = 'block';
            formLogin.style.display = 'none';
        }
    }

    function checkDeviceAuth(devices) {
        if (isAdmin) {
            setCustomerMode(false);
            startCustomerOrderQueueListener();
            return;
        }

        const myDevId = localStorage.getItem('uc_dev_id');
        const myDevPass = localStorage.getItem('uc_dev_pass');

        if (!myDevId || !devices[myDevId] || devices[myDevId].password !== myDevPass) {
            if (staffLoginRequested) {
                document.body.classList.remove('customer-mode');
                document.getElementById('authOverlay').style.display = 'flex';
            } else {
                setCustomerMode(true);
            }
        } else {
            setCustomerMode(false);
            document.getElementById('authOverlay').style.display = 'none';
            startCustomerOrderQueueListener();
        }
        updateAdminNavVisibility();
    }

    function getUserRole() {
        if (isAdmin) return "Quản lý";
        const myDevId = localStorage.getItem('uc_dev_id');
        if (myDevId && allDevicesData[myDevId]) {
            return allDevicesData[myDevId].role || "Phục vụ";
        }
        return "Phục vụ";
    }

    function getCurrentStaffName() {
        const myDevId = localStorage.getItem('uc_dev_id');
        return myDevId && allDevicesData[myDevId] && allDevicesData[myDevId].name
            ? allDevicesData[myDevId].name
            : "Admin";
    }

    function createTableActivity(action, details, fromTable, toTable) {
        const staffId = localStorage.getItem('uc_dev_id') || '';
        return {
            timestamp: Date.now(),
            staffId: staffId,
            staffName: getCurrentStaffName(),
            action: action,
            details: details,
            fromTable: fromTable || '',
            toTable: toTable || ''
        };
    }

    function escapeTableActivity(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, char => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[char]);
    }

    function setCustomerMode(enabled) {
        document.body.classList.toggle('customer-mode', enabled);
        if (enabled) {
            staffLoginRequested = false;
            document.getElementById('authOverlay').style.display = 'none';
            stopCustomerOrderQueueListener();
        }
    }

    function showStaffLogin() {
        const password = prompt("Nhập mã nhân viên để tiếp tục:");
        if (password === null) return;
        if (password !== '1111') {
            alert("Mã nhân viên không đúng.");
            return;
        }
        staffLoginRequested = true;
        setCustomerMode(false);
        staffLoginRequested = true;
        document.getElementById('authOverlay').style.display = 'flex';
        switchAuthTab('login');
    }

    function returnToCustomerMenu() {
        setCustomerMode(true);
    }

    function startCustomerOrderQueueListener() {
        const deviceId = localStorage.getItem('uc_dev_id');
        if (!isAdmin && (!deviceId || !allDevicesData[deviceId])) return;
        if (customerOrderQueueRef) return;

        customerOrderQueueRef = db.ref('customer_order_queue');
        customerOrderQueueRef.on('value', snapshot => {
            customerOrderQueueData = snapshot.val() || {};
            updateCustomerOrderQueueCount();
            if (currentTableSubTab === 'customerOrders') renderCustomerOrderQueue();
        }, error => {
            const list = document.getElementById('customerOrdersList');
            if (list) list.innerHTML = `<p style="color:var(--danger);">Không thể tải đơn khách: ${escapeTableActivity(error.message)}</p>`;
            console.error('Không thể tải hàng đợi đơn khách:', error);
        });
    }

    function stopCustomerOrderQueueListener() {
        if (customerOrderQueueRef) customerOrderQueueRef.off();
        customerOrderQueueRef = null;
        customerOrderQueueData = {};
        customerOrderDrafts = {};
        customerOrderEditSaving = {};
        updateCustomerOrderQueueCount();
    }

    function handleLogin() {
        const phone = (document.getElementById('loginPhone').value || '').trim();
        const pass = (document.getElementById('loginPass').value || '').trim();

        if (!phone || !pass) return alert("Vui lòng nhập đầy đủ số điện thoại và mật khẩu!");

        // Tìm trong allDevicesData
        const devKeys = Object.keys(allDevicesData || {});
        let matchedDevId = null;

        for (let i = 0; i < devKeys.length; i++) {
            const dev = allDevicesData[devKeys[i]];
            if (dev && String(dev.phone || '').trim() === phone && String(dev.password || '') === pass) {
                matchedDevId = devKeys[i];
                break;
            }
        }

        if (matchedDevId) {
            localStorage.setItem('uc_dev_id', matchedDevId);
            localStorage.setItem('uc_dev_pass', pass);
            document.getElementById('authOverlay').style.display = 'none';
            staffLoginRequested = false;
            setCustomerMode(false);
            startCustomerOrderQueueListener();
            updateAdminNavVisibility();
            updateShiftUI();
            renderActiveBills();
            alert("Đăng nhập thành công! Chúc bạn một ca làm việc vui vẻ.");
        } else {
            alert("Số điện thoại hoặc mật khẩu không chính xác!");
        }
    }

    function logoutCurrentAccount() {
        localStorage.removeItem('uc_dev_id');
        localStorage.removeItem('uc_dev_pass');
        isAdmin = false;
        document.getElementById('loginPhone').value = "";
        document.getElementById('loginPass').value = "";
        switchAuthTab('login');
        closeTableOrderView(true);
        showTab('tables');
        setCustomerMode(true);
        updateAdminNavVisibility();
        updateShiftUI();
        renderActiveBills();
    }

    function handleRegister() {
        const phone = (document.getElementById('regPhone').value || '').trim();
        const pass = (document.getElementById('regPass').value || '').trim();
        const name = (document.getElementById('regName').value || '').trim();
        const code = (document.getElementById('regCode').value || '').trim();

        if (!phone || !pass || !name || !code) return alert("Vui lòng điền đầy đủ số điện thoại, mật khẩu, tên nhân viên và mã đăng ký!");
        if (code !== String(currentRegCode)) return alert("Mã đăng ký không chính xác hoặc đã hết hạn!");

        // Kiểm tra xem số điện thoại đã được đăng ký trước đó chưa
        const devKeys = Object.keys(allDevicesData || {});
        const phoneExists = devKeys.some(k => {
            const dev = allDevicesData[k];
            return dev && String(dev.phone || '').trim() === phone;
        });

        if (phoneExists) {
            return alert("Số điện thoại này đã được đăng ký! Vui lòng chọn tab Đăng nhập hoặc sử dụng số khác.");
        }

        const newDevId = 'DEV_' + Date.now();
        db.ref('devices/' + newDevId).set({
            phone: phone,
            name: name,
            password: pass,
            role: 'Phục vụ',
            createdAt: new Date().toLocaleString('vi-VN')
        }).then(() => {
            localStorage.setItem('uc_dev_id', newDevId);
            localStorage.setItem('uc_dev_pass', pass);
            document.getElementById('authOverlay').style.display = 'none';
            staffLoginRequested = false;
            setCustomerMode(false);
            startCustomerOrderQueueListener();
            updateAdminNavVisibility();
            updateShiftUI();
            renderActiveBills();
            alert("Đăng ký thành công! Quyền mặc định của bạn là Phục vụ.");
        }).catch(err => {
            alert("Có lỗi xảy ra khi đăng ký: " + (err.message || err));
        });
    }

    function renderDevicesList(devices) {
        const list = document.getElementById('deviceList');
        list.innerHTML = '';
        if(Object.keys(devices).length === 0) {
            list.innerHTML = '<p style="color:gray; font-size:13px; text-align:center;">Chưa có thiết bị nào đăng ký.</p>';
            return;
        }
        Object.keys(devices).forEach(key => {
            const dev = devices[key];
            const currentRole = dev.role || 'Phục vụ';
            const phoneDisplay = dev.phone ? dev.phone : 'Chưa cập nhật';
            const passDisplay = dev.password || '---';
            list.innerHTML += `
                <div class="dev-item">
                    <div>
                        <b style="font-size:14px; color:var(--dark);">👤 ${dev.name}</b><br>
                        <span style="font-size:12px; color:#2b6cb0;">📞 SĐT: <b>${phoneDisplay}</b> | 🔑 MK: <b>${passDisplay}</b></span><br>
                        <span style="color:gray; font-size:11px;">Ngày tạo: ${dev.createdAt || 'N/A'}</span><br>
                        <select onchange="updateDeviceRole('${key}', this.value)" style="margin-top:8px; padding:6px; font-size:12px; border-radius:6px; font-weight:bold; border:1px solid #ddd;">
                            <option value="Phục vụ" ${currentRole === 'Phục vụ' ? 'selected' : ''}>Phục vụ (Không thể tính tiền)</option>
                            <option value="Thu ngân" ${currentRole === 'Thu ngân' ? 'selected' : ''}>Thu ngân (Được tính tiền)</option>
                            <option value="Quản lý" ${currentRole === 'Quản lý' ? 'selected' : ''}>Quản lý (Có mọi quyền)</option>
                        </select>
                    </div>
                    <button onclick="deleteDevice('${key}')" style="background:var(--danger); color:white; border:none; padding:8px 15px; border-radius:8px; font-weight:bold; font-size:11px; cursor:pointer;">XOÁ</button>
                </div>
            `;
        });
    }

    function updateDeviceRole(key, newRole) {
        db.ref('devices/' + key).update({ role: newRole }).then(() => {
            alert("Đã cập nhật quyền thành công!");
        });
    }

    function deleteDevice(key) {
        if (confirm("Xoá tài khoản này? Thiết bị của nhân viên này sẽ lập tức bị văng ra trang đăng nhập.")) {
            db.ref('devices/' + key).remove();
        }
    }

    function generateNewCode() {
        const newCode = Math.floor(10000 + Math.random() * 90000).toString();
        if(confirm("Tạo mã đăng ký mới? (Mã cũ sẽ không còn hiệu lực)")) {
            db.ref('settings/regCode').set(newCode);
        }
    }

    function copyCode() {
        if(currentRegCode === "Chưa có") return alert("Hãy tạo mã mới trước!");
        navigator.clipboard.writeText(currentRegCode).then(() => {
            alert("Đã sao chép mã: " + currentRegCode);
        }).catch(err => {
            alert("Lỗi sao chép, bạn có thể tự bôi đen và copy.");
        });
    }

    db.ref('menu').on('value', s => {
        menuData = s.val() || {};
        renderMenu();
        renderAdminMenu();
        renderCustomerMenu();
        renderCustomerMenuSettings();
        renderCustomerCart();
    });
    db.ref('tables').on('value', s => { tablesData = s.val()||{}; renderTables(); if(curTable) renderBill(); });

    db.ref('active_shift').on('value', s => { currentShift = s.val(); updateShiftUI(); renderActiveBills(); });

    function logEditHistory(actionType, details, reason, table) {
        let staffName = "Admin";
        const myDevId = localStorage.getItem('uc_dev_id');
        if (myDevId && allDevicesData && allDevicesData[myDevId] && allDevicesData[myDevId].name) {
            staffName = allDevicesData[myDevId].name;
        }
        const logData = {
            timestamp: new Date().toLocaleString('vi-VN'),
            time: new Date().toLocaleTimeString('vi-VN'),
            date: new Date().toLocaleDateString('vi-VN'),
            action: actionType,
            details: details,
            reason: reason || "Không có lý do",
            table: table || "N/A",
            staff: staffName
        };
        db.ref('edit_logs').push(logData);
        if (currentShift) {
            db.ref('active_shift/edit_history').push(logData);
        }
    }

    let editHistoryRequestId = 0;
    function renderEditHistory() {
        const list = document.getElementById('editHistoryList');
        if (!list) return;
        const status = document.getElementById('editHistoryStatus');
        const deleteAllButton = document.getElementById('btnDeleteAllEditHistory');
        const canManage = getUserRole() === 'Quản lý';
        const requestId = ++editHistoryRequestId;
        if (deleteAllButton) deleteAllButton.style.display = canManage ? 'inline-flex' : 'none';
        if (status) status.innerText = 'Đang tải lịch sử...';
        list.innerHTML = '';

        db.ref('edit_logs').once('value').then(snapshot => {
            if (requestId !== editHistoryRequestId) return;
            const data = snapshot.val() || {};
            const entries = Object.entries(data).reverse();
            if (status) status.innerText = `${entries.length} bản ghi`;
            if (entries.length === 0) {
                list.innerHTML = '<div style="color:gray; font-size:13px; text-align:center; padding:24px 12px; background:#f9f9f9; border-radius:10px;">Chưa có lịch sử sửa / xóa nào.</div>';
                return;
            }

            list.innerHTML = entries.map(([key, item]) => `
                <div class="history-entry-card">
                    <div class="history-entry-top">
                        <div style="font-weight:800; color:var(--dark);">⚠️ ${item.action || 'Thay đổi'} ${item.table ? '(Bàn ' + item.table + ')' : ''}<div style="margin-top:4px; color:#718096; font-size:11px; font-weight:400;">🕒 ${item.timestamp || item.time || 'Không rõ thời gian'}</div></div>
                        ${canManage ? `<button class="history-entry-delete" onclick="deleteEditHistory('${key}', this)">XÓA</button>` : ''}
                    </div>
                    <div style="color:#333; margin-bottom:8px;">${item.details || ''}</div>
                    <div style="background:#fff8df; color:#856404; padding:7px 9px; border-radius:7px; font-weight:700;">💬 Lý do: ${item.reason || 'Không có lý do'}</div>
                    <div style="color:#718096; font-size:11px; margin-top:8px; text-align:right;">👤 Thao tác: <b>${item.staff || 'N/A'}</b></div>
                </div>
            `).join('');
        }).catch(error => {
            if (requestId !== editHistoryRequestId) return;
            if (status) status.innerText = 'Không thể tải lịch sử.';
            list.innerHTML = '<div style="color:var(--danger); font-size:13px; padding:12px;">Lỗi tải lịch sử: ' + error.message + '</div>';
            console.error('Không thể tải lịch sử sửa/xóa:', error);
        });
    }

    function deleteEditHistory(key, button) {
        if (getUserRole() !== 'Quản lý') return alert("Chỉ tài khoản Quản lý mới có quyền xóa lịch sử!");
        if (!confirm("Xóa bản ghi lịch sử này?")) return;
        if (button) {
            button.disabled = true;
            button.innerText = 'ĐANG XÓA';
        }
        db.ref('edit_logs/' + key).remove().then(() => {
            renderEditHistory();
        }).catch(error => {
            if (button) {
                button.disabled = false;
                button.innerText = 'XÓA';
            }
            alert("Không thể xóa bản ghi: " + error.message);
        });
    }

    function deleteAllEditHistory() {
        if (getUserRole() !== 'Quản lý') return alert("Chỉ tài khoản Quản lý mới có quyền xóa lịch sử!");
        if (!confirm("Xóa toàn bộ lịch sử sửa/xóa? Thao tác này không thể hoàn tác.")) return;
        const button = document.getElementById('btnDeleteAllEditHistory');
        if (button) {
            button.disabled = true;
            button.innerText = 'ĐANG XÓA';
        }
        db.ref('edit_logs').remove().then(() => {
            if (button) {
                button.disabled = false;
                button.innerText = 'XÓA TẤT CẢ';
            }
            renderEditHistory();
        }).catch(error => {
            if (button) {
                button.disabled = false;
                button.innerText = 'XÓA TẤT CẢ';
            }
            alert("Không thể xóa lịch sử: " + error.message);
        });
    }

    function openActionReasonModal(title, description, buttonLabel, onConfirm, errorLabel) {
        if (reasonActionInProgress) {
            return alert("Đang xử lý thao tác trước đó, vui lòng đợi!");
        }

        pendingReasonAction = onConfirm;
        pendingReasonActionError = errorLabel || "Lỗi khi xử lý thao tác";
        reasonActionButtonLabel = buttonLabel || "XÁC NHẬN";
        document.getElementById('actionReasonTitle').innerText = title;
        document.getElementById('actionReasonDescription').innerText = description;
        document.getElementById('actionReasonInput').value = "";
        document.getElementById('actionReasonError').style.display = 'none';
        const confirmButton = document.getElementById('confirmActionReasonButton');
        confirmButton.disabled = false;
        confirmButton.innerText = reasonActionButtonLabel;
        document.getElementById('actionReasonModal').style.display = 'flex';
        setTimeout(() => document.getElementById('actionReasonInput').focus(), 0);
    }

    function closeActionReasonModal() {
        if (reasonActionInProgress) return;
        document.getElementById('actionReasonModal').style.display = 'none';
        document.getElementById('actionReasonInput').value = "";
        document.getElementById('actionReasonError').style.display = 'none';
        pendingReasonAction = null;
    }

    function confirmActionWithReason() {
        if (reasonActionInProgress) return;

        const reasonInput = document.getElementById('actionReasonInput');
        const reason = reasonInput.value.trim();
        if (!reason) {
            document.getElementById('actionReasonError').style.display = 'block';
            reasonInput.focus();
            return;
        }

        const action = pendingReasonAction;
        if (typeof action !== 'function') {
            closeActionReasonModal();
            return alert("Thao tác không còn hợp lệ, vui lòng thử lại!");
        }

        pendingReasonAction = null;
        reasonActionInProgress = true;
        const confirmButton = document.getElementById('confirmActionReasonButton');
        confirmButton.disabled = true;
        confirmButton.innerText = 'ĐANG XỬ LÝ';
        document.getElementById('actionReasonModal').style.display = 'none';
        reasonInput.value = "";
        document.getElementById('actionReasonError').style.display = 'none';

        const finishAction = () => {
            reasonActionInProgress = false;
            confirmButton.disabled = false;
            confirmButton.innerText = reasonActionButtonLabel;
        };

        try {
            const result = action(reason);
            if (result && typeof result.then === 'function') {
                result.then(finishAction).catch(error => {
                    finishAction();
                    console.error(pendingReasonActionError + ":", error);
                    alert(pendingReasonActionError + ": " + error.message);
                });
            } else {
                finishAction();
            }
        } catch (error) {
            finishAction();
            console.error(pendingReasonActionError + ":", error);
            alert(pendingReasonActionError + ": " + error.message);
        }
    }

    function deleteActiveTableBill() {
        if (!curTable) return alert("Chưa chọn bàn!");

        // Ràng buộc quyền quản lý mới được xóa tổng bill
        const role = getUserRole();
        if (role !== 'Quản lý') {
            return alert("Chỉ có tài khoản Quản lý mới có quyền xóa tổng hóa đơn!");
        }

        const tableData = tablesData[curTable];
        const items = tableData?.items || [];
        if (!items || items.length === 0) {
            return alert("Bàn " + curTable + " chưa có món nào trong bill!");
        }

        const tableId = curTable;
        openActionReasonModal(
            "Xóa toàn bộ hóa đơn",
            "Nhập lý do xóa/hủy toàn bộ hóa đơn Bàn " + tableId + ".",
            "XÓA HÓA ĐƠN",
            reason => {
                if (getUserRole() !== 'Quản lý') {
                    return alert("Chỉ có tài khoản Quản lý mới có quyền xóa tổng hóa đơn!");
                }

                const currentItems = tablesData[tableId]?.items || [];
                if (currentItems.length === 0) {
                    return alert("Bàn " + tableId + " chưa có món nào trong bill!");
                }

                const total = currentItems.reduce((sum, it) => sum + (it.price * it.qty), 0);
                const totalQty = currentItems.reduce((sum, it) => sum + it.qty, 0);
                logEditHistory("Xóa toàn bộ hóa đơn", `Xóa hóa đơn Bàn ${tableId} (${totalQty} món, tổng ${total.toLocaleString()}đ)`, reason, tableId);

                return db.ref('tables/' + tableId).remove().then(() => {
                    alert("Đã xóa hóa đơn Bàn " + tableId);
                    closeTableOrderView();
                    renderTables();
                });
            },
            "Lỗi khi xóa hóa đơn"
        );
    }

    function formatQRDisplayUrl(url) {
        if (!url) return "";
        if (url.includes('drive.google.com')) {
            let fileId = url.split('/d/')[1]?.split('/')[0];
            if (fileId) return `https://drive.google.com/thumbnail?id=${fileId}&sz=w500`;
        }
        return url;
    }

    function updateQRDisplay() {
        let displayUrl = formatQRDisplayUrl(qrUrl);
        const imgEl = document.getElementById('qrDisplay');
        if (imgEl) {
            imgEl.src = displayUrl;
            imgEl.style.display = (payMethod === 'transfer' && displayUrl) ? 'block' : 'none';
        }
    }

    db.ref('settings/qrUrl').on('value', s => {
        qrUrl = s.val() || "";
        document.getElementById('qrUrlInput').value = qrUrl;
        updateQRDisplay();
    });

    let isKitchenPrintEnabled = localStorage.getItem('uc_kitchen_print_enabled') !== 'false';

    function updateKitchenPrintUI() {
        const statusText = document.getElementById('kitchenPrintStatusText');
        const btnToggle = document.getElementById('btnToggleKitchenPrint');
        if (!statusText || !btnToggle) return;

        if (isKitchenPrintEnabled) {
            statusText.innerText = "ĐANG BẬT IN (ON)";
            statusText.style.color = "var(--success)";
            btnToggle.innerText = "BẬT (ON)";
            btnToggle.style.background = "var(--success)";
        } else {
            statusText.innerText = "ĐANG CHẶN IN (OFF)";
            statusText.style.color = "var(--danger)";
            btnToggle.innerText = "TẮT (OFF)";
            btnToggle.style.background = "var(--danger)";
        }
    }

    db.ref('settings/kitchenOrderPrint').on('value', s => {
        const val = s.val();
        if (val !== null && val !== undefined) {
            isKitchenPrintEnabled = (val === true);
        }
        localStorage.setItem('uc_kitchen_print_enabled', isKitchenPrintEnabled ? 'true' : 'false');
        updateKitchenPrintUI();
    });

    window.addEventListener('DOMContentLoaded', () => {
        updateKitchenPrintUI();
        const tableSelect = document.getElementById('customerTableSelect');
        if (tableSelect && tableSelect.options.length === 1) {
            for (let table = 1; table <= 40; table++) {
                tableSelect.add(new Option('Bàn ' + table, String(table)));
            }
        }
    });

    function toggleKitchenPrint() {
        isKitchenPrintEnabled = !isKitchenPrintEnabled;
        localStorage.setItem('uc_kitchen_print_enabled', isKitchenPrintEnabled ? 'true' : 'false');
        updateKitchenPrintUI();
        db.ref('settings/kitchenOrderPrint').set(isKitchenPrintEnabled);
    }

    let shiftLogsRequestId = 0;
    function loadShiftLogsData() {
        const fromInput = document.getElementById('dateFrom');
        const toInput = document.getElementById('dateTo');
        const list = document.getElementById('shiftLogsList');
        const resultCount = document.getElementById('shiftLogResultCount');
        if (!fromInput || !toInput || !list) return;

        const today = new Date();
        const todayValue = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
        if (!fromInput.value) fromInput.value = todayValue;
        if (!toInput.value) toInput.value = todayValue;

        const requestId = ++shiftLogsRequestId;
        const fromDate = new Date(fromInput.value + 'T00:00:00');
        const toDate = new Date(toInput.value + 'T23:59:59.999');
        const rangeLabel = document.getElementById('revenueRangeLabel');
        if (Number.isNaN(fromDate.getTime()) || Number.isNaN(toDate.getTime()) || fromDate > toDate) {
            if (resultCount) resultCount.innerText = 'Khoảng ngày không hợp lệ';
            list.innerHTML = '<p style="color:var(--danger); text-align:center; padding:16px;">Vui lòng chọn khoảng ngày hợp lệ.</p>';
            filterStats({});
            return;
        }

        if (rangeLabel) rangeLabel.innerText = `${fromDate.toLocaleDateString('vi-VN')} đến ${toDate.toLocaleDateString('vi-VN')}`;
        if (resultCount) resultCount.innerText = 'Đang tải ca trong khoảng đã chọn...';
        list.innerHTML = '<p style="color:#718096; text-align:center; padding:16px;">Đang tải lịch sử ca...</p>';
        filterStats({});

        db.ref('shift_logs')
            .orderByChild('timestamp')
            .startAt(fromDate.getTime())
            .endAt(toDate.getTime())
            .once('value')
            .then(snapshot => {
                if (requestId !== shiftLogsRequestId) return;
                const logs = snapshot.val() || {};
                renderShiftLogs(logs);
                filterStats(logs);
                if (resultCount) resultCount.innerText = `${Object.keys(logs).length} ca trong khoảng đã chọn`;
            })
            .catch(error => {
                if (requestId !== shiftLogsRequestId) return;
                if (resultCount) resultCount.innerText = 'Không thể tải lịch sử ca';
                list.innerHTML = '<p style="color:var(--danger); text-align:center; padding:16px;">Lỗi tải lịch sử ca: ' + error.message + '</p>';
                filterStats({});
                console.error('Không thể tải lịch sử ca:', error);
            });
    }

    function updateAdminNavVisibility() {
        const btn = document.getElementById('btnAdminNav');
        if (!btn) return;
        const role = getUserRole();
        if (role === 'Quản lý') {
            btn.style.display = 'flex';
        } else {
            btn.style.display = 'none';
        }
    }

    function accessAdmin() {
        const role = getUserRole();
        if (role !== 'Quản lý') {
            alert("Chỉ tài khoản Quản lý mới có quyền truy cập mục này!");
            return;
        }
        isAdmin = true;
        staffLoginRequested = false;
        setCustomerMode(false);
        startCustomerOrderQueueListener();
        document.getElementById('authOverlay').style.display = 'none';
        showTab('admin');
    }

    function setAppScreen(tabName, screenId) {
        const tab = document.getElementById('tab-' + tabName);
        const screen = document.getElementById(screenId);
        if (!tab || !screen || !tab.contains(screen)) {
            console.error('Không tìm thấy giao diện:', screenId);
            return;
        }
        tab.querySelectorAll('.app-screen').forEach(page => page.classList.remove('active'));
        screen.classList.add('active');
        const pageShell = tab.querySelector('.app-page-shell');
        if (pageShell) pageShell.scrollTop = 0;
    }

    function openStoreScreen(screen) {
        if (screen === 'orderHistory' && getUserRole() !== 'Quản lý') {
            alert("Chỉ tài khoản Quản lý mới có quyền xem lịch sử order!");
            return;
        }
        if (getUserRole() === 'Phục vụ') {
            updateStoreAccessUI();
            return;
        }
        setAppScreen('store', 'storeScreen-' + screen);
        if (screen === 'orderHistory') renderOrderHistory();
        else if (screen === 'customerMenu') renderCustomerMenuSettings();
    }

    function updateStoreAccessUI() {
        const role = getUserRole();
        const serviceOnly = role === 'Phục vụ';
        const historyCard = document.getElementById('storeOrderHistoryCard');
        const historyScreen = document.getElementById('storeScreen-orderHistory');
        if (historyCard) historyCard.style.display = role === 'Quản lý' ? 'flex' : 'none';
        if (historyScreen) historyScreen.style.display = role === 'Quản lý' ? '' : 'none';
        ['storeScreen-home', 'storeScreen-bills', 'storeScreen-menu', 'storeScreen-customerMenu', 'storeScreen-printer'].forEach(id => {
            const screen = document.getElementById(id);
            if (screen) screen.style.display = serviceOnly ? 'none' : '';
        });
    }

    let orderHistoryRequestId = 0;
    function renderOrderHistory() {
        if (getUserRole() !== 'Quản lý') {
            alert("Chỉ tài khoản Quản lý mới có quyền xem lịch sử order!");
            return;
        }

        const list = document.getElementById('storeOrderHistoryList');
        const status = document.getElementById('storeOrderHistoryStatus');
        if (!list || !status) return;

        const requestId = ++orderHistoryRequestId;
        status.innerText = 'Đang tải lịch sử...';
        list.innerHTML = '';

        db.ref('orders').once('value').then(snapshot => {
            if (requestId !== orderHistoryRequestId) return;
            if (getUserRole() !== 'Quản lý') return;

            const entries = Object.entries(snapshot.val() || {}).reverse();
            status.innerText = `${entries.length} lượt gửi in`;
            if (entries.length === 0) {
                list.innerHTML = '<div style="color:gray; font-size:13px; text-align:center; padding:24px 12px; background:#f9f9f9; border-radius:10px;">Chưa có lịch sử order.</div>';
                return;
            }

            list.innerHTML = entries.map(([key, order]) => {
                const items = Array.isArray(order && order.items) ? order.items : [];
                const dishNames = items.map(item => typeof item === 'string' ? item : item && (item.fName || item.name)).filter(Boolean);
                const staffName = order && (order.staffName || order.staff) || (items.find(item => item && item.orderStaff) || {}).orderStaff || 'Không rõ';
                return `<div style="background:#f9f9f9; border:1px solid #e6e8f0; border-radius:10px; padding:12px; margin-bottom:10px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px;">
                        <b style="color:var(--dark);">Nhân viên: ${escapeTableActivity(staffName)}</b>
                        <button onclick="deleteOrderHistoryEntry('${key}', this)" style="background:var(--danger-gradient); color:white; border:none; padding:7px 10px; border-radius:7px; font-size:11px; font-weight:bold; cursor:pointer;">XÓA</button>
                    </div>
                    <div style="color:#333; font-size:13px;">Món: ${dishNames.length ? dishNames.map(name => escapeTableActivity(name)).join(', ') : 'Không có thông tin món'}</div>
                </div>`;
            }).join('');
        }).catch(error => {
            if (requestId !== orderHistoryRequestId) return;
            status.innerText = 'Không thể tải lịch sử order.';
            list.innerHTML = '<div style="color:var(--danger); font-size:13px; padding:12px;">Lỗi tải lịch sử order: ' + escapeTableActivity(error.message) + '</div>';
            console.error('Không thể tải lịch sử order:', error);
        });
    }

    function deleteOrderHistoryEntry(key, button) {
        if (getUserRole() !== 'Quản lý') return alert("Chỉ tài khoản Quản lý mới có quyền xóa lịch sử order!");
        if (!confirm("Xóa lượt gửi in này khỏi lịch sử?")) return;
        if (button) {
            button.disabled = true;
            button.innerText = 'ĐANG XÓA';
        }
        db.ref('orders/' + key).remove().then(() => {
            renderOrderHistory();
        }).catch(error => {
            if (button) {
                button.disabled = false;
                button.innerText = 'XÓA';
            }
            alert("Không thể xóa lượt gửi in: " + error.message);
        });
    }

    function deleteAllOrderHistory() {
        if (getUserRole() !== 'Quản lý') return alert("Chỉ tài khoản Quản lý mới có quyền xóa lịch sử order!");
        if (!confirm("Xóa toàn bộ lịch sử order? Thao tác này không thể hoàn tác.")) return;
        const button = document.getElementById('btnDeleteAllOrders');
        if (button) {
            button.disabled = true;
            button.innerText = 'ĐANG XÓA';
        }
        db.ref('orders').remove().then(() => {
            if (button) {
                button.disabled = false;
                button.innerText = 'XÓA TẤT CẢ';
            }
            renderOrderHistory();
        }).catch(error => {
            if (button) {
                button.disabled = false;
                button.innerText = 'XÓA TẤT CẢ';
            }
            alert("Không thể xóa toàn bộ lịch sử order: " + error.message);
        });
    }

    function openAdminScreen(screen) {
        setAppScreen('admin', 'adminScreen-' + screen);
        if (screen === 'revenue') loadShiftLogsData();
        else if (screen === 'editHistory') renderEditHistory();
    }

    function startShift() {
        if (getUserRole() !== 'Quản lý') {
            return alert("Chỉ tài khoản Quản lý mới có quyền mở ca!");
        }
        return db.ref('active_shift').set({start: new Date().toLocaleString('vi-VN'), revenue: 0, revenueCash: 0, revenueTransfer: 0})
            .catch(error => alert("Không thể mở ca: " + error.message));
    }

    function endShift() {
        if (getUserRole() !== 'Quản lý') {
            return alert("Chỉ tài khoản Quản lý mới có quyền chốt ca!");
        }
        if(!currentShift) return alert("Không có ca nào đang mở!");
        if(confirm("Xác nhận CHỐT CA? Toàn bộ bàn sẽ được dọn trống và dữ liệu sẽ được xuất ra báo cáo Google Sheets.")) {
            let chiTietHoaDon = "";
            if (currentShift.history) {
                Object.values(currentShift.history).forEach((bill) => {
                    (bill.items || []).forEach(it => {
                        let thanhTienMon = it.price * it.qty;
                        chiTietHoaDon += `${it.fName} x${it.qty}  ${thanhTienMon.toLocaleString()}đ\n`;
                    });
                });
                chiTietHoaDon = chiTietHoaDon.trim();
            } else {
                chiTietHoaDon = "Không có đơn hàng";
            }

            const payload = {
                ngayThang: new Date().toLocaleDateString('vi-VN'),
                dienGiai: chiTietHoaDon,
                hinhThucThanhToan: `TM: ${(currentShift.revenueCash || 0).toLocaleString()}đ | CK: ${(currentShift.revenueTransfer || 0).toLocaleString()}đ`,
                soTien: currentShift.revenue || 0
            };

            const scriptUrl = "https://script.google.com/macros/s/AKfycby5W6tkb__SKAfpcUGXdDTjwKmWAS_vg02PM0993YcbNdrtQAqZZxK7FBbU0OM0Yht1/exec";

            fetch(scriptUrl, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            }).then(() => console.log("Đã gửi lệnh xuất Sheets")).catch(e => alert("Lỗi gửi Sheets: " + e));

            const data = {
                start: currentShift.start, end: new Date().toLocaleTimeString('vi-VN'),
                date: new Date().toLocaleDateString('vi-VN'),
                revenue: currentShift.revenue || 0,
                revenueCash: currentShift.revenueCash || 0,
                revenueTransfer: currentShift.revenueTransfer || 0,
                timestamp: Date.now()
            };
            db.ref('shift_logs').push(data).then(() => {
                db.ref('active_shift').remove();
                db.ref('tables').remove();
                alert("Đã chốt ca thành công!");
            });
        }
    }

    function deleteShiftLog(key, button) {
        if (getUserRole() !== 'Quản lý') return alert("Chỉ tài khoản Quản lý mới có quyền xóa lịch sử ca!");
        if (!confirm("Bạn muốn xóa vĩnh viễn lịch sử ca này?")) return;
        if (button) {
            button.disabled = true;
            button.innerText = 'ĐANG XÓA';
        }
        db.ref('shift_logs/' + key).remove().then(() => {
            loadShiftLogsData();
        }).catch(error => {
            if (button) {
                button.disabled = false;
                button.innerText = 'XÓA';
            }
            alert("Không thể xóa lịch sử ca: " + error.message);
        });
    }

    function renderShiftLogs(logs) {
        const list = document.getElementById('shiftLogsList');
        if (!list) return;
        list.innerHTML = '';
        const entries = Object.entries(logs || {}).reverse();
        if (entries.length === 0) {
            list.innerHTML = '<p style="color:gray; text-align:center; padding:16px;">Không có ca nào trong khoảng ngày đã chọn.</p>';
            return;
        }
        entries.forEach(([key, log]) => {
            const start = log.start ? (log.start.split(',')[1] || log.start) : '—';
            const revenue = Number(log.revenue) || 0;
            const cash = Number(log.revenueCash) || 0;
            const transfer = Number(log.revenueTransfer) || 0;
            list.innerHTML += `<div class="shift-log-card"><div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;"><div><b style="color:var(--dark);">📅 ${log.date || 'Không rõ ngày'}</b><br><small style="color:gray;">🕒 ${start} - ${log.end || '—'}</small></div><button onclick="deleteShiftLog('${key}', this)" style="background:var(--danger); color:white; border:none; border-radius:8px; font-size:11px; padding:7px 10px; font-weight:bold;">XÓA</button></div><div style="font-size:12px; margin-top:10px; color:#555;">💵 Tiền mặt: ${cash.toLocaleString()}đ &nbsp;|&nbsp; 💳 Chuyển khoản: ${transfer.toLocaleString()}đ</div><div style="color:var(--danger); font-weight:900; font-size:17px; margin-top:9px; border-top:1px dashed #ddd; padding-top:9px;">Tổng doanh thu: ${revenue.toLocaleString()}đ</div></div>`;
        });
    }

    function exportShiftLogs() {
        let pass = prompt("Nhập mật khẩu quản lý để tải dữ liệu lịch sử ca:");
        if (pass === null) return;

        if (pass !== "1905") {
            alert("Sai mật khẩu! Không thể tải dữ liệu.");
            return;
        }

        db.ref('shift_logs').once('value').then(snapshot => {
            const logs = snapshot.val();
            if (!logs) {
                alert("Chưa có dữ liệu lịch sử ca nào để tải!");
                return;
            }

            let csvContent = "\uFEFF";
            csvContent += "Ngày,Giờ Mở Ca,Giờ Chốt Ca,Tiền Mặt,Chuyển Khoản,Tổng Doanh Thu\n";

            Object.values(logs).forEach(log => {
                let date = log.date || "";
                let start = (log.start || "").replace(/,/g, ' -');
                let end = (log.end || "").replace(/,/g, ' -');
                let cash = log.revenueCash || 0;
                let transfer = log.revenueTransfer || 0;
                let total = log.revenue || 0;

                csvContent += `${date},${start},${end},${cash},${total}\n`;
            });

            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement("a");
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", `Lich_Su_Ca_UyenCoffee_${new Date().toLocaleDateString('vi-VN').replace(/\//g, '-')}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }).catch(error => {
            alert("Lỗi khi lấy dữ liệu: " + error);
        });
    }

    function renderActiveBills() {
        const section = document.getElementById('activeBillSection');
        const list = document.getElementById('activeBillsList'); list.innerHTML = '';
        if(!currentShift || !currentShift.history) { section.style.display = 'none'; return; }
        section.style.display = 'block';
        const role = getUserRole();
        const myDevId = localStorage.getItem('uc_dev_id') || '';
        const myStaffName = getCurrentStaffName();
        const historyEntries = Object.entries(currentShift.history).reverse().filter(([key, bill]) => {
            if (role !== 'Thu ngân') return true;
            if (bill.payStaffId) return bill.payStaffId === myDevId;
            return Boolean(myDevId && bill.payStaff === myStaffName);
        });
        if (role === 'Thu ngân' && historyEntries.length === 0) {
            list.innerHTML = '<p style="color:gray; text-align:center; padding:16px;">Bạn chưa có hóa đơn thanh toán nào trong ca này.</p>';
            return;
        }
        historyEntries.forEach(([key, bill]) => {
            let staffDisplay = bill.payStaff ? ` | 💳 TT: <span style="color: var(--primary); font-weight: 800;">${bill.payStaff}</span>` : (bill.staff ? ` | 👤 ${bill.staff}` : '');
            let timeDetail = `Vào: ${bill.startTime || 'N/A'} - Ra: ${bill.payTime || bill.time || 'N/A'}`;
            let itemsHtml = (bill.items || []).map((it, idx) => {
                return `<div class="detail-item"><span><b>${it.qty}x</b> ${it.fName}</span><span>${(it.price * it.qty).toLocaleString()}đ <span style="color:var(--danger); cursor:pointer; font-weight:bold; margin-left:5px;" onclick="deleteItemInBill('${key}', ${idx})"> (X)</span></span></div>`;
            }).join('');
            list.innerHTML += `<div class="bill-history-card"><div style="margin-bottom:8px;"><b>Bàn ${bill.table} (${timeDetail})${staffDisplay} - <span style="color:${bill.method === 'transfer' ? 'var(--primary)' : 'var(--success)'}">${bill.method === 'transfer' ? '💳 CK' : '💵 TM'}</span></b><div style="float:right; display:flex; gap:5px;"><button style="color:white; background:var(--primary); border:none; border-radius:4px; font-weight:bold; padding:4px 8px; font-size:10px; cursor:pointer;" onclick="reprintBill('${key}')">IN LẠI</button><button style="color:white; background:var(--danger); border:none; border-radius:4px; font-weight:bold; padding:4px 8px; font-size:10px; cursor:pointer;" onclick="deleteBill('${key}')">XÓA</button></div></div>${itemsHtml}<div style="color:var(--primary); font-weight:900; margin-top:10px; border-top:1px solid #eee; padding-top:8px; font-size:15px;">Tổng: ${bill.total.toLocaleString()}đ</div></div>`;
        });
    }

    function deleteItemInBill(billKey, itemIdx) {
        // Ràng buộc quyền quản lý mới được xóa món trong bill đã thanh toán
        const role = getUserRole();
        if (role !== 'Quản lý') {
            return alert("Chỉ có tài khoản Quản lý mới có quyền xóa món khỏi hóa đơn đã thanh toán!");
        }

        if (!currentShift || !currentShift.history || !currentShift.history[billKey]) return;
        const bill = currentShift.history[billKey];
        const item = bill.items ? bill.items[itemIdx] : null;
        if (!item) return;

        openActionReasonModal(
            "Xóa món khỏi bill đã thanh toán",
            "Nhập lý do xóa món " + item.fName + " khỏi bill đã thanh toán (Bàn " + bill.table + ").",
            "XÓA MÓN",
            reason => {
                if (getUserRole() !== 'Quản lý') {
                    return alert("Chỉ có tài khoản Quản lý mới có quyền xóa món khỏi hóa đơn đã thanh toán!");
                }

                const currentBill = currentShift && currentShift.history && currentShift.history[billKey];
                const currentItem = currentBill && currentBill.items ? currentBill.items[itemIdx] : null;
                if (!currentBill || !currentItem) return;

                const subAmount = currentItem.price * currentItem.qty;
                const method = currentBill.method || 'cash';
                logEditHistory("Xóa món khỏi bill đã thanh toán", `Xóa món ${currentItem.fName} (${currentItem.qty}x, ${subAmount.toLocaleString()}đ) khỏi bill Bàn ${currentBill.table}`, reason, currentBill.table);

                const updatedItems = currentBill.items.slice();
                updatedItems.splice(itemIdx, 1);
                const updatedBillTotal = currentBill.total - subAmount;
                const updatedRevenue = currentShift.revenue - subAmount;
                const updatedCashRevenue = method === 'cash' ? (currentShift.revenueCash || 0) - subAmount : currentShift.revenueCash;
                const updatedTransferRevenue = method === 'cash' ? currentShift.revenueTransfer : (currentShift.revenueTransfer || 0) - subAmount;
                let updates = {};
                updates['active_shift/history/' + billKey + '/items'] = updatedItems;
                updates['active_shift/history/' + billKey + '/total'] = updatedBillTotal;
                updates['active_shift/revenue'] = updatedRevenue;
                if (method === 'cash') updates['active_shift/revenueCash'] = updatedCashRevenue;
                else updates['active_shift/revenueTransfer'] = updatedTransferRevenue;
                return db.ref().update(updates).then(() => {
                    currentBill.items = updatedItems;
                    currentBill.total = updatedBillTotal;
                    currentShift.revenue = updatedRevenue;
                    if (method === 'cash') currentShift.revenueCash = updatedCashRevenue;
                    else currentShift.revenueTransfer = updatedTransferRevenue;
                    renderActiveBills();
                });
            },
            "Lỗi khi xóa món khỏi bill đã thanh toán"
        );
    }

    function reprintBill(key) {
        if (!currentShift || !currentShift.history || !currentShift.history[key]) return;
        const bill = currentShift.history[key];

        let timeDetail = `Vào: ${bill.startTime || 'N/A'} - Ra: ${bill.payTime || bill.time || 'N/A'}`;
        let staffDisplay = bill.payStaff || bill.staff || "Admin";

        if (!confirm(`XÁC NHẬN IN LẠI HÓA ĐƠN?\n\n- Bàn: ${bill.table}\n- Thời gian: ${timeDetail}\n- Thu ngân: ${staffDisplay}\n- Tổng tiền: ${(bill.total || 0).toLocaleString()}đ\n\nBạn có chắc chắn muốn gửi lệnh in lại hóa đơn này không?`)) {
            return;
        }

        let receiptPayload = {
            type: 'receipt',
            isReprint: true,
            table: bill.table,
            items: bill.items || [],
            total: bill.total || 0,
            timestamp: Date.now(),
            printed: false,
            staffName: staffDisplay,
            staff: staffDisplay
        };

        db.ref('orders').push(receiptPayload).then(() => {
            alert("Đã gửi yêu cầu in lại hóa đơn Bàn " + bill.table + " thành công!");
        }).catch(err => {
            alert("Lỗi khi gửi yêu cầu in lại hóa đơn: " + err.message);
        });
    }

    function deleteBill(key) {
        // Ràng buộc quyền quản lý mới được xóa bill đã thanh toán
        const role = getUserRole();
        if (role !== 'Quản lý') {
            return alert("Chỉ có tài khoản Quản lý mới có quyền xóa hóa đơn đã thanh toán!");
        }

        if (!currentShift || !currentShift.history || !currentShift.history[key]) return;
        const bill = currentShift.history[key];

        openActionReasonModal(
            "Xóa bill đã thanh toán",
            "Nhập lý do xóa bill đã thanh toán (Bàn " + bill.table + " - " + bill.total.toLocaleString() + "đ).",
            "XÓA BILL",
            reason => {
                if (getUserRole() !== 'Quản lý') {
                    return alert("Chỉ có tài khoản Quản lý mới có quyền xóa hóa đơn đã thanh toán!");
                }

                const currentBill = currentShift && currentShift.history && currentShift.history[key];
                if (!currentBill) return;
                const method = currentBill.method || 'cash';
                logEditHistory("Xóa bill đã thanh toán", `Xóa bill Bàn ${currentBill.table} (Tổng tiền: ${currentBill.total.toLocaleString()}đ)`, reason, currentBill.table);

                const updatedRevenue = (currentShift.revenue || 0) - currentBill.total;
                const updatedCashRevenue = method === 'cash' ? (currentShift.revenueCash || 0) - currentBill.total : currentShift.revenueCash;
                const updatedTransferRevenue = method === 'cash' ? currentShift.revenueTransfer : (currentShift.revenueTransfer || 0) - currentBill.total;
                let updates = {};
                updates['active_shift/revenue'] = updatedRevenue;
                if (method === 'cash') updates['active_shift/revenueCash'] = updatedCashRevenue;
                else updates['active_shift/revenueTransfer'] = updatedTransferRevenue;
                updates['active_shift/history/' + key] = null;
                return db.ref().update(updates).then(() => {
                    currentShift.revenue = updatedRevenue;
                    if (method === 'cash') currentShift.revenueCash = updatedCashRevenue;
                    else currentShift.revenueTransfer = updatedTransferRevenue;
                    delete currentShift.history[key];
                    renderActiveBills();
                });
            },
            "Lỗi khi xóa bill đã thanh toán"
        );
    }

    function filterStats(logs) {
        let total = 0;
        let cash = 0;
        let transfer = 0;
        Object.values(logs || {}).forEach(log => {
            total += Number(log.revenue) || 0;
            cash += Number(log.revenueCash) || 0;
            transfer += Number(log.revenueTransfer) || 0;
        });
        const totalEl = document.getElementById('statFiltered');
        const cashEl = document.getElementById('statCashFiltered');
        const transferEl = document.getElementById('statTransferFiltered');
        if (totalEl) totalEl.innerText = total.toLocaleString() + 'đ';
        if (cashEl) cashEl.innerText = cash.toLocaleString() + 'đ';
        if (transferEl) transferEl.innerText = transfer.toLocaleString() + 'đ';
    }

    let currentTableSubTab = 'tables';

    function hasUnconfirmedItems() {
        if (!curTable || !tablesData[curTable]) return false;
        let items = tablesData[curTable].items || [];
        return items.some(it => !it.sent);
    }

    function switchTableSubTab(sub) {
        if (curTable && hasUnconfirmedItems()) {
            alert("Vui lòng bấm XÁC NHẬN đơn hàng trước khi chuyển tab!");
            return;
        }
        if (!['tables', 'bills', 'customerOrders'].includes(sub)) return;
        currentTableSubTab = sub;
        [['tables', 'subtab-btn-tables'], ['bills', 'subtab-btn-bills'], ['customerOrders', 'subtab-btn-customerOrders']].forEach(([tab, id]) => {
            const button = document.getElementById(id);
            button.style.borderBottom = sub === tab ? '3px solid var(--primary)' : 'none';
            button.style.color = sub === tab ? 'var(--primary)' : '#666';
        });
        closeTableOrderView();
        const tableList = document.getElementById('list-tables');
        const queueList = document.getElementById('customerOrdersList');
        tableList.style.display = sub === 'customerOrders' ? 'none' : 'grid';
        queueList.style.display = sub === 'customerOrders' ? 'block' : 'none';
        if (sub === 'customerOrders') renderCustomerOrderQueue();
        else renderTables();
    }

    function closeTableOrderView(force = false) {
        if (!force && curTable && hasUnconfirmedItems()) {
            alert("Vui lòng bấm XÁC NHẬN đơn hàng trước khi thoát ra khỏi bàn!");
            return false;
        }
        document.getElementById('table-order-view').style.display = 'none';
        document.getElementById('list-tables').style.display = 'grid';
        document.getElementById('table-subtabs').style.display = 'flex';
        curTable = null;
        return true;
    }

    function renderTables() {
        const container = document.getElementById('list-tables'); container.innerHTML = '';
        let countVisible = 0;

        for(let i=1; i<=40; i++) {
            let t = tablesData[i] || { status: 'white' };

            let tableTotal = 0;
            if(t.items && t.items.length > 0) {
                t.items.forEach(item => { tableTotal += item.price * item.qty; });
            }
            if (tableTotal === 0 && t.status !== 'white') {
                db.ref('tables/' + i).update({ status: 'white', items: null, startTime: null, startTimestamp: null, activityLog: null });
                t.status = 'white';
            }

            if (currentTableSubTab === 'bills' && tableTotal === 0) {
                continue;
            }
            countVisible++;

            let serveBoxHtml = `<div onclick="event.stopPropagation(); handleServeTap(${i})" style="width: 85%; margin: 2px auto 6px auto; padding: 5px 2px; font-size: 9px; text-align: center; border-radius: 6px; cursor: pointer; transition: 0.2s; ${t.needsServing ? 'background: var(--danger-gradient); color: white; font-weight: bold; border: none; box-shadow: 0 2px 5px rgba(220,53,69,0.3);' : 'background: rgba(255,255,255,0.6); color: #888; border: 1px dashed rgba(0,0,0,0.1);'}">${t.needsServing ? 'CẦN BƯNG NƯỚC' : 'TRỐNG'}</div>`;

            let priceHtml = tableTotal > 0 ? `<div class="price-display" style="color:var(--danger); font-size:12px; font-weight:bold; margin-top:2px;">${tableTotal.toLocaleString()}đ</div>` : '';

            const startTimestamp = getTableStartTimestamp(t);
            let timeText = tableTimeElapsed(startTimestamp);
            let statusDisplay = (tableTotal > 0 ? '' : 'Trống') + (timeText ? ` - ${timeText}` : '');

            container.innerHTML += `<div class="table-card status-${t.status}" onclick="selectTable(${i})">
                <div style="font-size:16px; margin-bottom:4px;">🖨️</div>
                <span style="font-size:14px; font-weight:bold;">Bàn ${i}</span>
                ${priceHtml}
                <div class="table-timer timer-display" data-table-total="${tableTotal}" data-start-at="${startTimestamp || ''}" style="margin-top:2px; font-size:11px; background:none; padding:0; color:#666;">${statusDisplay}</div>
                ${serveBoxHtml}
            </div>`;
        }

        if (currentTableSubTab === 'bills' && countVisible === 0) {
            container.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: gray; font-weight: bold;">Không có bàn nào đang có hóa đơn chưa thanh toán.</div>';
        }
    }

    function updateCustomerOrderQueueCount() {
        const button = document.getElementById('subtab-btn-customerOrders');
        const badge = document.getElementById('customerOrderQueueBadge');
        if (!button || !badge) return;
        const count = Object.values(customerOrderQueueData || {}).filter(order => order && order.status === 'pending').length;
        badge.textContent = count;
        badge.style.display = count ? 'inline-flex' : 'none';
        button.setAttribute('aria-label', count ? `Khách đợi, ${count} đơn chưa duyệt` : 'Khách đợi');
    }

    function renderCustomerOrderQueue() {
        const list = document.getElementById('customerOrdersList');
        if (!list) return;
        if (getUserRole() === 'Phục vụ') {
            list.innerHTML = '<p style="padding:24px; text-align:center; color:var(--danger);">Chỉ nhân viên có quyền quản lý hóa đơn mới xem được đơn khách.</p>';
            return;
        }

        const entries = Object.entries(customerOrderQueueData || {}).filter(([, order]) => order && (order.status === 'pending' || order.status === 'approving')).reverse();
        const activeKeys = new Set(entries.map(([key]) => key));
        Object.keys(customerOrderDrafts).forEach(key => {
            if (!activeKeys.has(key)) delete customerOrderDrafts[key];
        });
        if (!entries.length) {
            list.innerHTML = '<p style="padding:36px 12px; text-align:center; color:#718096;">Hiện không có khách nào đang chờ duyệt.</p>';
            return;
        }

        list.innerHTML = entries.map(([key, order]) => {
            const table = Number(order.table) || 0;
            const draft = customerOrderDrafts[key];
            const isEditing = Boolean(draft && order.status === 'pending');
            const items = isEditing ? draft.items : (Array.isArray(order.items) ? order.items : []);
            const total = isEditing
                ? calculateCustomerOrderTotal(items)
                : (Number(order.total) || 0);
            const isApproving = order.status === 'approving';
            const itemLines = isEditing
                ? items.map((item, index) => {
                    const itemName = String(item.name || item.fName || 'Món');
                    const qty = Math.max(1, Math.floor(Number(item.qty) || 1));
                    const type = String(item.type || 'Không áp dụng');
                    const typeOptions = [...new Set([type, 'Nóng', 'Đá', 'Không áp dụng'])];
                    return `<div style="padding:10px 0; border-bottom:1px dashed #e5e7eb;">
                        <div style="display:flex; justify-content:space-between; gap:8px;"><b>${escapeTableActivity(itemName)}</b><b>${((Number(item.price) || 0) * qty).toLocaleString()}đ</b></div>
                        <div style="display:flex; align-items:center; gap:7px; margin:8px 0;">
                            <button onclick="changeCustomerOrderDraftQuantity('${escapeTableActivity(key)}',${index},-1)" ${qty <= 1 ? 'disabled' : ''} aria-label="Giảm số lượng" style="width:32px; height:32px; border:1px solid #ddd; border-radius:7px; background:white;">−</button>
                            <b>${qty}</b>
                            <button onclick="changeCustomerOrderDraftQuantity('${escapeTableActivity(key)}',${index},1)" aria-label="Tăng số lượng" style="width:32px; height:32px; border:1px solid #ddd; border-radius:7px; background:white;">+</button>
                            <button onclick="removeCustomerOrderDraftItem('${escapeTableActivity(key)}',${index})" style="margin-left:auto; padding:7px 9px; border:0; border-radius:7px; background:var(--danger); color:white;">XÓA MÓN</button>
                        </div>
                        <div style="display:grid; grid-template-columns:110px 1fr; gap:7px;">
                            <select onchange="updateCustomerOrderDraftItem('${escapeTableActivity(key)}',${index},'type',this.value)" style="min-width:0; padding:8px; border:1px solid #ddd; border-radius:7px; background:white;">${typeOptions.map(option => `<option value="${escapeTableActivity(option)}" ${option === type ? 'selected' : ''}>${escapeTableActivity(option)}</option>`).join('')}</select>
                            <input maxlength="160" value="${escapeTableActivity(item.note || '')}" onchange="updateCustomerOrderDraftItem('${escapeTableActivity(key)}',${index},'note',this.value)" placeholder="Ghi chú món" style="min-width:0; padding:8px; border:1px solid #ddd; border-radius:7px;">
                        </div>
                    </div>`;
                }).join('')
                : items.map(item => `<div style="padding:5px 0; border-bottom:1px dashed #e5e7eb;">${Number(item.qty) || 1} × ${escapeTableActivity(item.fName || item.name || 'Món')} <b style="float:right;">${((Number(item.price) || 0) * (Number(item.qty) || 1)).toLocaleString()}đ</b></div>`).join('');
            const time = order.timestamp ? new Date(Number(order.timestamp)).toLocaleString('vi-VN') : 'Không rõ thời gian';
            const menuOptions = Object.entries(menuData || {})
                .filter(([, item]) => item && typeof item === 'object' && !Array.isArray(item) && !isCustomerMenuItemSoldOut(item) && getCustomerMenuItemName(item) && getCustomerMenuItemPrice(item) > 0)
                .map(([menuKey, item]) => `<option value="${escapeTableActivity(menuKey)}">${escapeTableActivity(getCustomerMenuItemName(item))} · ${getCustomerMenuItemPrice(item).toLocaleString()}đ</option>`)
                .join('');
            const safeKey = escapeTableActivity(key);
            const actions = isEditing
                ? `<div style="display:grid; gap:8px; margin-top:10px;">
                    <div style="display:flex; gap:8px;">
                        <select id="customerOrderAddMenu-${safeKey}" ${menuOptions ? '' : 'disabled'} style="flex:1; min-width:0; padding:9px; border:1px solid #ddd; border-radius:8px; background:white;"><option value="">-- Chọn món để thêm --</option>${menuOptions}</select>
                        <button onclick="addCustomerOrderDraftItem('${safeKey}')" ${menuOptions ? '' : 'disabled'} style="padding:9px; border:0; border-radius:8px; background:var(--primary); color:white; font-weight:bold;">THÊM</button>
                    </div>
                    <div style="display:flex; gap:8px;">
                        <button onclick="saveCustomerOrderDraft('${safeKey}')" ${customerOrderEditSaving[key] ? 'disabled' : ''} style="flex:1; padding:10px; border:0; border-radius:8px; background:var(--success); color:white; font-weight:bold;">${customerOrderEditSaving[key] ? 'ĐANG LƯU...' : 'LƯU CHỈNH SỬA'}</button>
                        <button onclick="cancelCustomerOrderEdit('${safeKey}')" ${customerOrderEditSaving[key] ? 'disabled' : ''} style="padding:10px; border:1px solid #ddd; border-radius:8px; background:white;">HỦY</button>
                    </div>
                </div>`
                : `<div style="display:flex; gap:8px;">
                    <button ${isApproving ? 'disabled' : ''} onclick="startCustomerOrderEdit('${safeKey}')" style="padding:10px; border:1px solid #ddd; border-radius:8px; background:white; font-weight:bold;">CHỈNH SỬA</button>
                    <button ${isApproving ? 'disabled' : ''} onclick="approveCustomerOrder('${safeKey}')" style="flex:1; padding:10px; border:0; border-radius:8px; background:var(--success); color:white; font-weight:bold;">${isApproving ? 'ĐANG DUYỆT...' : 'DUYỆT VÀO BÀN'}</button>
                    <button ${isApproving ? 'disabled' : ''} onclick="rejectCustomerOrder('${safeKey}')" style="padding:10px; border:0; border-radius:8px; background:var(--danger); color:white; font-weight:bold;">TỪ CHỐI</button>
                </div>`;
            return `<div style="padding:14px; margin-bottom:12px; border:1px solid #e5e7eb; border-left:4px solid var(--primary); border-radius:12px; background:white;">
                <div style="display:flex; justify-content:space-between; gap:8px; align-items:start;">
                    <div><b style="color:var(--dark);">Đơn khách · Bàn ${table}</b><div style="margin-top:4px; color:#718096; font-size:11px;">${escapeTableActivity(time)}</div></div>
                    <b style="color:var(--primary);">${total.toLocaleString()}đ</b>
                </div>
                ${isEditing ? '<small style="display:block; color:#718096; margin-top:8px;">Giá món theo menu, không thể chỉnh sửa.</small>' : ''}
                <div style="margin:10px 0;">${itemLines}</div>
                ${actions}
            </div>`;
        }).join('');
    }

    function calculateCustomerOrderTotal(items) {
        return items.reduce((sum, item) => sum + (Number(item.price) || 0) * (Math.max(1, Math.floor(Number(item.qty) || 1))), 0);
    }

    function getCustomerOrderItemsSignature(items) {
        return JSON.stringify((Array.isArray(items) ? items : []).map(item => [
            String(item && (item.name || item.fName) || ''),
            Number(item && item.price) || 0,
            Number(item && item.qty) || 0,
            String(item && item.type || ''),
            String(item && item.note || '')
        ]));
    }

    function buildCustomerOrderItemName(item) {
        const name = String(item.name || item.fName || 'Món').trim();
        const type = item.type && item.type !== 'Không áp dụng' ? ` (${item.type})` : '';
        const note = item.note ? `: ${String(item.note).trim()}` : '';
        return `${name}${type}${note}`;
    }

    function startCustomerOrderEdit(key) {
        if (getUserRole() === 'Phục vụ') return alert("Bạn không có quyền chỉnh sửa đơn khách.");
        const order = customerOrderQueueData[key];
        if (!order || order.status !== 'pending') return alert("Đơn này không còn chờ duyệt.");
        const items = Array.isArray(order.items) ? order.items : [];
        if (!items.length) return alert("Đơn không có món để chỉnh sửa.");
        customerOrderDrafts[key] = {
            items: items.map(item => ({ ...item })),
            baseItemsSignature: getCustomerOrderItemsSignature(items)
        };
        renderCustomerOrderQueue();
    }

    function changeCustomerOrderDraftQuantity(key, index, change) {
        const draft = customerOrderDrafts[key];
        if (!draft || !draft.items[index]) return;
        const nextQuantity = Math.floor(Number(draft.items[index].qty) || 1) + change;
        if (nextQuantity < 1) return;
        draft.items[index].qty = nextQuantity;
        renderCustomerOrderQueue();
    }

    function removeCustomerOrderDraftItem(key, index) {
        const draft = customerOrderDrafts[key];
        if (!draft) return;
        draft.items.splice(index, 1);
        renderCustomerOrderQueue();
    }

    function updateCustomerOrderDraftItem(key, index, field, value) {
        const draft = customerOrderDrafts[key];
        const item = draft && draft.items[index];
        if (!item || !['type', 'note'].includes(field)) return;
        item.name = String(item.name || item.fName || 'Món').trim();
        item[field] = field === 'note' ? String(value || '').trim() : String(value || 'Không áp dụng');
        item.fName = buildCustomerOrderItemName(item);
    }

    function addCustomerOrderDraftItem(key) {
        const draft = customerOrderDrafts[key];
        const select = document.getElementById(`customerOrderAddMenu-${key}`);
        const menuItem = select && menuData[select.value];
        if (!draft || !menuItem || isCustomerMenuItemSoldOut(menuItem)) return;
        const name = getCustomerMenuItemName(menuItem);
        const price = getCustomerMenuItemPrice(menuItem);
        if (!name || price <= 0) return alert("Món này thiếu tên hoặc giá hợp lệ trong menu.");
        const item = {
            name,
            price,
            qty: 1,
            type: menuItem.hasHotCold === false ? 'Không áp dụng' : 'Đá',
            note: '',
            done: false,
            sent: false,
            orderStaff: 'Khách QR'
        };
        item.fName = buildCustomerOrderItemName(item);
        draft.items.push(item);
        renderCustomerOrderQueue();
    }

    function cancelCustomerOrderEdit(key) {
        if (customerOrderEditSaving[key]) return;
        delete customerOrderDrafts[key];
        renderCustomerOrderQueue();
    }

    async function saveCustomerOrderDraft(key) {
        if (customerOrderEditSaving[key]) return;
        if (getUserRole() === 'Phục vụ') return alert("Bạn không có quyền chỉnh sửa đơn khách.");
        const draft = customerOrderDrafts[key];
        if (!draft || !draft.items.length) return alert("Đơn phải còn ít nhất một món. Nếu cần, hãy từ chối đơn.");
        const items = draft.items.map(item => {
            const normalized = { ...item };
            normalized.name = String(item.name || item.fName || '').trim();
            normalized.price = Number(item.price);
            normalized.qty = Math.floor(Number(item.qty));
            normalized.type = String(item.type || 'Không áp dụng');
            normalized.note = String(item.note || '').trim();
            normalized.fName = buildCustomerOrderItemName(normalized);
            return normalized;
        });
        if (items.some(item => !item.name || !Number.isFinite(item.price) || item.price <= 0 || !Number.isInteger(item.qty) || item.qty < 1)) {
            return alert("Thông tin món trong đơn không hợp lệ; vui lòng kiểm tra món, giá và số lượng.");
        }

        customerOrderEditSaving[key] = true;
        renderCustomerOrderQueue();
        try {
            const actor = getCurrentStaffName();
            const result = await db.ref('customer_order_queue/' + key).transaction(order => {
                if (!order || order.status !== 'pending' || getCustomerOrderItemsSignature(order.items) !== draft.baseItemsSignature) return;
                return {
                    ...order,
                    items,
                    total: calculateCustomerOrderTotal(items),
                    editedBy: actor,
                    editedAt: Date.now()
                };
            }, undefined, false);
            if (!result.committed) throw new Error("Đơn đã được thay đổi hoặc đang được nhân viên khác xử lý. Hãy tải lại danh sách.");
            delete customerOrderDrafts[key];
        } catch (error) {
            alert("Không thể lưu chỉnh sửa đơn khách: " + error.message);
            console.error('Không thể lưu chỉnh sửa đơn khách QR:', error);
        } finally {
            delete customerOrderEditSaving[key];
            renderCustomerOrderQueue();
        }
    }

    async function approveCustomerOrder(key) {
        if (getUserRole() === 'Phục vụ') return alert("Bạn không có quyền duyệt đơn khách.");
        if (!currentShift) return alert("Cần mở ca trước khi duyệt đơn khách.");

        const actor = getCurrentStaffName();
        const shouldPrint = isKitchenPrintEnabled;
        const queueRef = db.ref('customer_order_queue/' + key);
        let claimedOrder = null;
        let tableUpdated = false;
        let kitchenOrderSent = false;
        try {
            const claim = await queueRef.transaction(order => {
                if (!order || order.status !== 'pending') return;
                return { ...order, status: 'approving', approvedBy: actor, approvedAt: Date.now() };
            });
            if (!claim.committed) return alert("Đơn này đã được nhân viên khác xử lý.");
            claimedOrder = claim.snapshot.val();

            const tableId = Number(claimedOrder.table);
            if (!Number.isInteger(tableId) || tableId < 1 || tableId > 40 || !Array.isArray(claimedOrder.items) || !claimedOrder.items.length) {
                throw new Error("Thông tin bàn hoặc món trong đơn không hợp lệ.");
            }

            const approvedItems = claimedOrder.items.map(item => ({
                ...item,
                done: false,
                sent: true,
                orderStaff: 'Khách QR'
            }));
            const activityKey = db.ref(`tables/${tableId}/activityLog`).push().key;
            const tableResult = await db.ref('tables/' + tableId).transaction(table => {
                const current = table || {};
                const existingItems = Array.isArray(current.items) ? current.items : [];
                return {
                    ...current,
                    items: existingItems.concat(approvedItems),
                    startTime: current.startTime || new Date().toLocaleTimeString('vi-VN'),
                    startTimestamp: getTableStartTimestamp(current) || Date.now(),
                    status: 'red',
                    activityLog: {
                        ...(current.activityLog || {}),
                        [activityKey]: createTableActivity('Duyệt đơn QR', `Nhận đơn khách QR vào bàn ${tableId}`, tableId, '')
                    }
                };
            }, undefined, false);
            if (!tableResult.committed) throw new Error("Không thể cập nhật bàn.");
            tableUpdated = true;

            if (shouldPrint) {
                await db.ref('orders').push(createKitchenOrderPayload(tableId, approvedItems, actor));
                kitchenOrderSent = true;
            }
            await queueRef.remove();
            alert(shouldPrint
                ? `Đã duyệt và gửi in đơn vào bàn ${tableId}.`
                : `Đã duyệt đơn vào bàn ${tableId}, nhưng cài đặt in bếp đang tắt.`);
        } catch (error) {
            if (claimedOrder && !tableUpdated) {
                try {
                    await queueRef.transaction(order => {
                        if (!order || order.status !== 'approving' || order.approvedBy !== actor) return;
                        const restored = { ...order, status: 'pending' };
                        delete restored.approvedBy;
                        delete restored.approvedAt;
                        return restored;
                    });
                } catch (restoreError) {
                    console.error('Không thể trả đơn khách về hàng đợi:', restoreError);
                }
            } else if (tableUpdated) {
                queueRef.update({ status: 'approved' }).catch(updateError => console.error('Không thể cập nhật trạng thái đơn đã duyệt:', updateError));
            }
            const failureMessage = !tableUpdated
                ? "Không thể duyệt đơn khách: " + error.message
                : shouldPrint && !kitchenOrderSent
                    ? "Đơn đã được thêm vào bàn nhưng chưa gửi được lệnh in: " + error.message
                    : "Đơn đã được thêm vào bàn" + (kitchenOrderSent ? " và gửi in" : "") + ", nhưng không thể hoàn tất dọn hàng đợi: " + error.message;
            alert(failureMessage);
            console.error('Không thể duyệt đơn khách QR:', error);
        }
    }

    function rejectCustomerOrder(key) {
        if (getUserRole() === 'Phục vụ') return alert("Bạn không có quyền xử lý đơn khách.");
        if (!confirm("Từ chối và xóa đơn khách này khỏi hàng đợi?")) return;
        db.ref('customer_order_queue/' + key).remove().catch(error => {
            alert("Không thể từ chối đơn khách: " + error.message);
            console.error('Không thể từ chối đơn khách QR:', error);
        });
    }

    function getTableStartTimestamp(table) {
        if (Number.isFinite(Number(table.startTimestamp)) && Number(table.startTimestamp) > 0) return Number(table.startTimestamp);
        if (!table.startTime) return 0;
        const parsed = new Date(table.startTime).getTime();
        if (Number.isFinite(parsed)) return parsed;
        const timeMatch = String(table.startTime).match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(SA|CH|AM|PM)?/i);
        if (!timeMatch) return 0;
        let hours = Number(timeMatch[1]);
        const period = (timeMatch[4] || '').toUpperCase();
        if ((period === 'CH' || period === 'PM') && hours < 12) hours += 12;
        if ((period === 'SA' || period === 'AM') && hours === 12) hours = 0;
        const fallback = new Date();
        fallback.setHours(hours, Number(timeMatch[2]), Number(timeMatch[3]) || 0, 0);
        return fallback.getTime();
    }

    function tableTimeElapsed(startTimestamp) {
        if (!startTimestamp) return '';
        const elapsedMinutes = Math.max(0, Math.floor((Date.now() - startTimestamp) / 60000));
        if (elapsedMinutes < 60) return `${Math.max(1, elapsedMinutes)}p`;
        const hours = Math.floor(elapsedMinutes / 60);
        const minutes = elapsedMinutes % 60;
        return minutes ? `${hours}h${minutes}p` : `${hours}h`;
    }

    function updateTableTimers() {
        document.querySelectorAll('.timer-display').forEach(timer => {
            const elapsed = tableTimeElapsed(Number(timer.dataset.startAt));
            const total = Number(timer.dataset.tableTotal) || 0;
            timer.innerText = `${total > 0 ? '' : 'Trống'}${elapsed ? `${total > 0 ? '' : ' - '}${elapsed}` : ''}`;
        });
    }

    setInterval(updateTableTimers, 30000);

    let currentOrderSubView = 'menu';

    function selectTable(i) {
        if (curTable && curTable !== i && hasUnconfirmedItems()) {
            alert("Vui lòng bấm XÁC NHẬN đơn hàng trước khi chọn bàn khác!");
            return;
        }
        curTable = i;
        document.getElementById('orderHeaderTitle').innerText = "BÀN " + i + " - MENU";
        document.getElementById('list-tables').style.display = 'none';
        document.getElementById('table-subtabs').style.display = 'none';
        document.getElementById('table-order-view').style.display = 'flex';

        if (currentTableSubTab === 'bills') {
            setOrderSubView('bill');
        } else {
            setOrderSubView('menu');
        }

        renderBill();
    }

    function setOrderSubView(view) {
        currentOrderSubView = view;
        const menuSec = document.getElementById('menu-section-flex');
        const billSec = document.getElementById('bill-section-part');
        const btnToggle = document.getElementById('btnToggleOrderView');
        const headerTitle = document.getElementById('orderHeaderTitle');

        if (view === 'bill') {
            menuSec.style.display = 'none';
            billSec.style.display = 'flex';
            btnToggle.innerText = '← CHỌN MÓN';
            headerTitle.innerText = "BÀN " + curTable + " - HOÁ ĐƠN";
        } else {
            menuSec.style.display = 'flex';
            billSec.style.display = 'none';
            btnToggle.innerText = 'Xem đơn >';
            headerTitle.innerText = "BÀN " + curTable + " - MENU";
        }
    }

    function toggleOrderSubView() {
        if (currentOrderSubView === 'menu') {
            setOrderSubView('bill');
        } else {
            setOrderSubView('menu');
        }
    }

    function renderMenu() {
        const m = document.getElementById('list-menu');
        const sb = document.getElementById('category-sidebar');
        m.innerHTML = ''; sb.innerHTML = '';

        let grouped = {};
        Object.values(menuData).forEach(it => {
            let cat = it.category || 'Khác';
            if(!grouped[cat]) grouped[cat] = [];
            grouped[cat].push(it);
        });

        Object.keys(grouped).forEach(cat => {
            grouped[cat].sort((a, b) => {
                let aSold = a.soldOut ? 1 : 0;
                let bSold = b.soldOut ? 1 : 0;
                return bSold - aSold;
            });
        });

        sb.innerHTML += `<div class="cat-btn active" onclick="scrollToCat('cat-all', this)">Tất cả</div>`;

        let isFirst = true;
        for (let cat in grouped) {
            let catId = "cat-" + cat.replace(/\s+/g, '-').toLowerCase();

            sb.innerHTML += `<div class="cat-btn" onclick="scrollToCat('${catId}', this)">${cat}</div>`;

            let headerAttr = isFirst ? 'id="cat-all"' : '';
            isFirst = false;

            m.innerHTML += `<div ${headerAttr} id="${catId}" class="cat-header">${cat}</div>`;

            grouped[cat].forEach(it => {
                let hasHC = it.hasHotCold !== false;
                let escapedName = (it.name || '').replace(/'/g, "\\'");
                if (it.soldOut) {
                    m.innerHTML += `<div class="menu-item sold-out"><div style="color:var(--dark); font-weight:bold; font-size:12px; line-height:1.2; width:100%; word-break:break-word;">${it.name}</div><span style="color:var(--danger); font-size:11px; font-weight:900; margin-top:2px; display:inline-block;">HẾT MÓN</span><span style="color:var(--primary); font-size: 12px; font-weight:bold; margin-top:2px; display:inline-block;">${it.price/1000}k</span></div>`;
                } else {
                    m.innerHTML += `<div class="menu-item" onclick="openOpt('${escapedName}', ${it.price}, ${hasHC})"><div style="color:var(--dark); font-weight:bold; font-size:12px; line-height:1.2; width:100%; word-break:break-word;">${it.name}</div><span style="color:var(--primary); font-size: 12px; font-weight:bold; margin-top:4px; display:inline-block;">${it.price/1000}k</span></div>`;
                }
            });
        }
    }

    function getCustomerMenuItemName(item) {
        return String(item && (item.name || item.fName || item.productName || item.title) || '').trim();
    }

    function getCustomerMenuItemPrice(item) {
        const price = Number(item && (item.price !== undefined ? item.price : item.unitPrice));
        return Number.isFinite(price) && price > 0 ? price : 0;
    }

    function getCustomerMenuCategory(item) {
        return String(item && (item.category || item.categoryName || item.group) || 'Khác').trim() || 'Khác';
    }

    function isCustomerMenuItemSoldOut(item) {
        const value = item && item.soldOut;
        return value === true || value === 1 || (typeof value === 'string' && ['true', '1', 'yes', 'hết món', 'sold out'].includes(value.trim().toLowerCase()));
    }

    function getCustomerMenuImage(item) {
        const image = item && (item.customerImageUrl || item.imageUrl || item.image || item.photoUrl);
        const url = image && typeof image === 'object' ? (image.url || image.src) : image;
        return normalizeCustomerImageUrl(url);
    }

    function renderCustomerMenu() {
        const categoryList = document.getElementById('customerCategoryList');
        const menuGrid = document.getElementById('customerMenuGrid');
        if (!categoryList || !menuGrid) return;

        const entries = Object.entries(menuData || {}).filter(([, item]) => item && typeof item === 'object' && !Array.isArray(item));
        const categories = [...new Set(entries.map(([, item]) => getCustomerMenuCategory(item)))];
        if (!categories.includes(customerSelectedCategory)) customerSelectedCategory = categories[0] || null;

        categoryList.innerHTML = categories.map((category, index) =>
            `<button class="customer-category-btn ${customerSelectedCategory === category ? 'active' : ''}" onclick="setCustomerCategoryByIndex(${index})">${escapeTableActivity(category)}</button>`
        ).join('');

        if (entries.length === 0) {
            menuGrid.innerHTML = '<div style="grid-column:1/-1; padding:40px 12px; text-align:center; color:#718096;">Menu hiện chưa có món.</div>';
            renderCustomerCart();
            return;
        }

        menuGrid.innerHTML = categories.map((category, categoryIndex) => {
            const categoryItems = entries.filter(([, item]) => getCustomerMenuCategory(item) === category);
            const cards = categoryItems.map(([key, item]) => {
                const imageUrl = getCustomerMenuImage(item);
                const name = getCustomerMenuItemName(item);
                const price = getCustomerMenuItemPrice(item);
                const soldOut = isCustomerMenuItemSoldOut(item);
                const canOrder = Boolean(name && price > 0 && !soldOut);
                const image = imageUrl
                    ? `<img class="customer-menu-image" src="${escapeTableActivity(imageUrl)}" alt="${escapeTableActivity(name || 'Món')}" loading="lazy" onerror="this.outerHTML='<div class=&quot;customer-menu-image-placeholder&quot;>☕</div>'">`
                    : '<div class="customer-menu-image-placeholder">☕</div>';
                return `<article class="customer-menu-card">
                    ${image}
                    <div class="customer-menu-info">
                        <h3>${escapeTableActivity(name || 'Chưa có tên món')}</h3>
                        <small>${escapeTableActivity(getCustomerMenuCategory(item))}</small>
                        <div class="customer-menu-price">${price.toLocaleString()}đ</div>
                        <button class="customer-menu-add" ${canOrder ? '' : 'disabled'} onclick="selectCustomerMenuItem('${escapeTableActivity(key)}')">${soldOut ? 'HẾT MÓN' : canOrder ? 'CHỌN MÓN' : 'THIẾU TÊN/GIÁ'}</button>
                    </div>
                </article>`;
            }).join('');
            return `<h2 id="customer-menu-category-${categoryIndex}" class="customer-menu-category-heading" data-category-index="${categoryIndex}">${escapeTableActivity(category)}</h2>${cards}`;
        }).join('');
        renderCustomerCart();
    }

    function setCustomerCategory(category) {
        customerSelectedCategory = category;
        const categoryIndex = [...new Set(Object.values(menuData || {}).filter(item => item && typeof item === 'object' && !Array.isArray(item)).map(getCustomerMenuCategory))].indexOf(category);
        const menuGrid = document.getElementById('customerMenuGrid');
        const heading = document.getElementById(`customer-menu-category-${categoryIndex}`);
        if (!menuGrid || !heading) return;
        const targetTop = heading.getBoundingClientRect().top - menuGrid.getBoundingClientRect().top + menuGrid.scrollTop;
        menuGrid.scrollTo({ top: targetTop, behavior: 'smooth' });
        updateCustomerCategoryButtons();
    }

    function setCustomerCategoryByIndex(index) {
        const categories = [...new Set(Object.values(menuData || {}).filter(item => item && typeof item === 'object' && !Array.isArray(item)).map(getCustomerMenuCategory))];
        if (categories[index] !== undefined) setCustomerCategory(categories[index]);
    }

    function updateCustomerCategoryFromScroll() {
        const menuGrid = document.getElementById('customerMenuGrid');
        if (!menuGrid) return;
        const headings = menuGrid.querySelectorAll('.customer-menu-category-heading');
        if (!headings.length) return;
        const marker = menuGrid.getBoundingClientRect().top + 20;
        let activeHeading = headings[0];
        headings.forEach(heading => {
            if (heading.getBoundingClientRect().top <= marker) activeHeading = heading;
        });
        const activeIndex = Number(activeHeading.dataset.categoryIndex);
        const buttons = document.querySelectorAll('#customerCategoryList .customer-category-btn');
        buttons.forEach((button, index) => button.classList.toggle('active', index === activeIndex));
        customerSelectedCategory = [...new Set(Object.values(menuData || {}).filter(item => item && typeof item === 'object' && !Array.isArray(item)).map(getCustomerMenuCategory))][activeIndex] || null;
    }

    function updateCustomerCategoryButtons() {
        const buttons = document.querySelectorAll('#customerCategoryList .customer-category-btn');
        const categories = [...new Set(Object.values(menuData || {}).filter(item => item && typeof item === 'object' && !Array.isArray(item)).map(getCustomerMenuCategory))];
        buttons.forEach((button, index) => button.classList.toggle('active', categories[index] === customerSelectedCategory));
    }

    function selectCustomerMenuItem(key) {
        const item = menuData[key];
        if (!item || isCustomerMenuItemSoldOut(item)) return;
        if (!getCustomerMenuItemName(item) || !getCustomerMenuItemPrice(item)) {
            return alert("Món này thiếu tên hoặc giá trong menu chính nên chưa thể đặt.");
        }
        customerPendingMenuKey = key;
        customerPendingType = item.hasHotCold === false ? 'Không áp dụng' : 'Đá';
        document.getElementById('customerOptionTitle').innerText = item.name || 'Chọn món';
        document.getElementById('customerHotColdOptions').style.display = item.hasHotCold === false ? 'none' : 'grid';
        document.getElementById('customerItemNote').value = '';
        updateCustomerItemTypeUI();
        document.getElementById('customerOptionsModal').style.display = 'flex';
    }

    function setCustomerItemType(type) {
        customerPendingType = type;
        updateCustomerItemTypeUI();
    }

    function updateCustomerItemTypeUI() {
        document.getElementById('customerHotButton').className = customerPendingType === 'Nóng' ? 'opt-btn active' : 'opt-btn';
        document.getElementById('customerColdButton').className = customerPendingType === 'Đá' ? 'opt-btn active' : 'opt-btn';
    }

    function addCustomerItemToCart() {
        const item = menuData[customerPendingMenuKey];
        if (!item || isCustomerMenuItemSoldOut(item)) {
            closeModal('customerOptionsModal');
            alert("Món đã hết hoặc không còn trong menu.");
            return;
        }
        const name = getCustomerMenuItemName(item);
        const price = getCustomerMenuItemPrice(item);
        if (!name || !price) {
            closeModal('customerOptionsModal');
            alert("Món này thiếu tên hoặc giá trong menu chính nên chưa thể đặt.");
            return;
        }
        customerCart.push({
            menuKey: customerPendingMenuKey,
            name: name,
            price: price,
            type: item.hasHotCold === false ? 'Không áp dụng' : customerPendingType,
            note: document.getElementById('customerItemNote').value.trim(),
            qty: 1
        });
        closeModal('customerOptionsModal');
        renderCustomerCart();
    }

    function changeCustomerCartItem(index, change) {
        const item = customerCart[index];
        if (!item) return;
        item.qty += change;
        if (item.qty <= 0) customerCart.splice(index, 1);
        renderCustomerCart();
    }

    function renderCustomerCart() {
        const cartBar = document.getElementById('customerCartBar');
        const countLabel = document.getElementById('customerCartCount');
        const totalLabel = document.getElementById('customerCartTotal');
        const checkoutItems = document.getElementById('customerCheckoutItems');
        const checkoutTotal = document.getElementById('customerCheckoutTotal');
        if (!cartBar || !countLabel || !totalLabel) return;

        customerCart.forEach(entry => {
            const latestItem = menuData[entry.menuKey];
            if (latestItem) {
                entry.name = getCustomerMenuItemName(latestItem) || entry.name;
                entry.price = getCustomerMenuItemPrice(latestItem);
            }
        });
        const count = customerCart.reduce((sum, item) => sum + item.qty, 0);
        const total = customerCart.reduce((sum, item) => sum + item.price * item.qty, 0);
        cartBar.classList.toggle('has-items', count > 0);
        countLabel.innerText = `${count} món`;
        totalLabel.innerText = `${total.toLocaleString()}đ`;
        if (checkoutTotal) checkoutTotal.innerText = `${total.toLocaleString()}đ`;
        if (checkoutItems) {
            checkoutItems.innerHTML = customerCart.length ? customerCart.map((item, index) => `
                <div class="customer-cart-row">
                    <div style="min-width:0;"><b>${escapeTableActivity(item.name)}</b><br><small>${escapeTableActivity(item.type)}${item.note ? ' · ' + escapeTableActivity(item.note) : ''}</small><br>${(item.price * item.qty).toLocaleString()}đ</div>
                    <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
                        <button onclick="changeCustomerCartItem(${index}, -1)" aria-label="Giảm số lượng">−</button>
                        <b>${item.qty}</b>
                        <button onclick="changeCustomerCartItem(${index}, 1)" aria-label="Tăng số lượng">+</button>
                    </div>
                </div>
            `).join('') : '<p style="text-align:center; color:#718096;">Chưa chọn món.</p>';
        }
    }

    function openCustomerCheckout() {
        if (!customerCart.length) return alert("Vui lòng chọn ít nhất một món.");
        renderCustomerCart();
        document.getElementById('customerCheckoutModal').style.display = 'flex';
    }

    function submitCustomerOrder() {
        const tableValue = document.getElementById('customerTableSelect').value;
        const table = Number(tableValue);
        if (!tableValue || !Number.isInteger(table) || table < 1 || table > 40) {
            return alert("Vui lòng chọn số bàn để gửi đơn.");
        }
        if (!customerCart.length) return alert("Vui lòng chọn ít nhất một món.");

        const items = [];
        for (const entry of customerCart) {
            const menuItem = menuData[entry.menuKey];
            if (!menuItem || isCustomerMenuItemSoldOut(menuItem)) {
                return alert(`Món "${entry.name}" hiện đã hết hoặc không còn trong menu. Vui lòng cập nhật đơn.`);
            }
            const name = getCustomerMenuItemName(menuItem);
            const price = getCustomerMenuItemPrice(menuItem);
            if (!name || !price) {
                return alert(`Món "${entry.name}" thiếu tên hoặc giá trong menu chính.`);
            }
            const typeText = menuItem.hasHotCold === false ? '' : ` (${entry.type})`;
            const fullName = `${name}${typeText}${entry.note ? ': ' + entry.note : ''}`;
            items.push({
                fName: fullName,
                name: name,
                price: price,
                qty: entry.qty,
                type: entry.type,
                note: entry.note,
                done: false,
                sent: false,
                orderStaff: 'Khách QR'
            });
        }

        const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
        const button = document.getElementById('customerSubmitOrderButton');
        button.disabled = true;
        button.innerText = 'ĐANG GỬI...';
        const queueRef = db.ref('customer_order_queue');
        const fallbackKey = queueRef.push().key;
        const submittedAt = Date.now();
        const submittedOrder = {
            source: 'qr',
            status: 'pending',
            table: table,
            items: items,
            total: total,
            timestamp: submittedAt
        };
        queueRef.transaction(queue => {
            if (queue !== null && (typeof queue !== 'object' || Array.isArray(queue))) {
                throw new Error("Dữ liệu hàng đợi đơn khách không hợp lệ.");
            }
            const current = { ...(queue || {}) };
            const pendingForTable = Object.entries(current)
                .filter(([, order]) => order && order.status === 'pending' && Number(order.table) === table)
                .sort((a, b) => (Number(a[1].timestamp) || submittedAt) - (Number(b[1].timestamp) || submittedAt));

            if (pendingForTable.length) {
                const [targetKey, firstOrder] = pendingForTable[0];
                const mergedItems = [];
                let firstTimestamp = submittedAt;
                pendingForTable.forEach(([orderKey, order]) => {
                    if (Array.isArray(order.items)) mergedItems.push(...order.items);
                    const orderTimestamp = Number(order.timestamp);
                    if (Number.isFinite(orderTimestamp) && orderTimestamp > 0) firstTimestamp = Math.min(firstTimestamp, orderTimestamp);
                    if (orderKey !== targetKey) delete current[orderKey];
                });
                mergedItems.push(...items);
                current[targetKey] = {
                    ...firstOrder,
                    source: 'qr',
                    status: 'pending',
                    table,
                    items: mergedItems,
                    total: calculateCustomerOrderTotal(mergedItems),
                    timestamp: firstTimestamp,
                    updatedAt: submittedAt
                };
            } else {
                const stableKey = `table_${table}`;
                const orderKey = Object.prototype.hasOwnProperty.call(current, stableKey) ? fallbackKey : stableKey;
                current[orderKey] = { ...submittedOrder, updatedAt: submittedAt };
            }
            return current;
        }, undefined, false).then(result => {
            if (!result.committed) throw new Error("Không thể đưa đơn vào hàng chờ.");
            customerCart = [];
            renderCustomerCart();
            closeModal('customerCheckoutModal');
            document.getElementById('customerTableSelect').value = '';
            alert(`Đã gửi đơn bàn ${table}. Nếu bàn đã có đơn chờ duyệt, món mới đã được gộp chung.`);
        }).catch(error => {
            const permissionDenied = error.code === 'PERMISSION_DENIED' || /PERMISSION_DENIED|permission denied/i.test(error.message || '');
            alert(permissionDenied
                ? "Firebase Rules đang từ chối quyền tạo đơn tại customer_order_queue. Cần cấp quyền phù hợp trong Realtime Database Rules."
                : "Không thể gửi đơn: " + error.message);
            console.error('Không thể gửi đơn khách QR:', error);
        }).finally(() => {
            button.disabled = false;
            button.innerText = 'GỬI ĐƠN CHỜ DUYỆT';
        });
    }

    function scrollToCat(catId, btn) {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        let el = document.getElementById(catId);
        if(el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function checkShiftRequired() {
        if (!currentShift) {
            alert("Phải MỞ CA MỚI trong mục 'Cửa Hàng' thì mới có thể thực hiện gọi món và thanh toán!");
            return false;
        }
        return true;
    }

    function openOpt(name, price, hasHotCold = true) {
        if(!curTable) return alert("Chọn bàn!");
        if(!checkShiftRequired()) return;

        let isSoldOut = false;
        Object.values(menuData).forEach(item => {
            if(item.name === name && item.soldOut) isSoldOut = true;
        });
        if(isSoldOut) return alert("Món này đã hết, không thể gọi!");

        let staffName = "Admin";
        const myDevId = localStorage.getItem('uc_dev_id');
        if (myDevId && allDevicesData[myDevId] && allDevicesData[myDevId].name) {
            staffName = allDevicesData[myDevId].name;
        }

        if (!hasHotCold) {
            let items = tablesData[curTable]?.items || [];
            items.unshift({fName: name, price: price, qty: 1, done: false, sent: false, orderStaff: staffName});
            const tableData = tablesData[curTable] || {};
            const activityKey = db.ref(`tables/${curTable}/activityLog`).push().key;
            const updates = {
                items: items,
                startTime: tableData.startTime || new Date().toLocaleTimeString('vi-VN'),
                startTimestamp: getTableStartTimestamp(tableData) || Date.now(),
                status: tableData.status === 'green' ? 'green' : 'white'
            };
            updates[`activityLog/${activityKey}`] = createTableActivity('Gọi món', `${name} x1`);
            db.ref('tables/'+curTable).update(updates);
            return;
        }

        tempItem = {name, price, staffName};
        document.getElementById('optTitle').innerText = name;
        document.getElementById('optModal').style.display = 'flex';
        updateOptUI();
    }

    function confirmAdd() {
        if(!checkShiftRequired()) return;
        let note = document.getElementById('optNote').value.trim();
        let fullName = `${tempItem.name} (${curType})${note ? ': ' + note : ''}`;
        let items = tablesData[curTable]?.items || [];
        items.unshift({fName: fullName, price: tempItem.price, qty: 1, done: false, sent: false, orderStaff: tempItem.staffName || "Admin"});
        const tableData = tablesData[curTable] || {};
        const activityKey = db.ref(`tables/${curTable}/activityLog`).push().key;
        const updates = {
            items: items,
            startTime: tableData.startTime || new Date().toLocaleTimeString('vi-VN'),
            startTimestamp: getTableStartTimestamp(tableData) || Date.now(),
            status: tableData.status === 'green' ? 'green' : 'white'
        };
        updates[`activityLog/${activityKey}`] = createTableActivity('Gọi món', `${fullName} x1`);
        db.ref('tables/'+curTable).update(updates);

        document.getElementById('optNote').value = '';
        closeModal('optModal');
    }

    function renderBill() {
        const b = document.getElementById('billItems'); b.innerHTML = ''; let total = 0; let totalQty = 0;
        let items = tablesData[curTable]?.items || [];
        items.forEach((it, idx) => {
            total += it.price * it.qty;
            totalQty += it.qty;
            b.innerHTML += `<div class="bill-row" onclick="openQtyEdit(${idx})"><span class="${!it.done?'item-not-done':''}" style="font-size:14px; margin-bottom:4px;"><b style="color:var(--primary)">${it.qty}x</b> ${it.fName}</span><span style="color:#555; font-weight:bold;">${(it.price * it.qty).toLocaleString()}đ</span></div>`;
        });
        const activityLog = tablesData[curTable]?.activityLog || {};
        const activityEntries = Object.values(activityLog).sort((a, b) => (Number(a.timestamp) || 0) - (Number(b.timestamp) || 0));
        if (activityEntries.length) {
            b.innerHTML += `<div style="padding:10px 8px; margin-top:10px; border-top:1px solid #e5e7eb;"><b style="font-size:12px; color:var(--dark);">Lịch sử order / chuyển bàn</b>${activityEntries.map(entry => `<div style="font-size:11px; color:#596579; padding:6px 0; border-bottom:1px dashed #e5e7eb;">${new Date(Number(entry.timestamp) || Date.now()).toLocaleTimeString('vi-VN')} · <b>${escapeTableActivity(entry.staffName || 'Nhân viên')}</b> · ${escapeTableActivity(entry.action || 'Thao tác')}: ${escapeTableActivity(entry.details || '')}</div>`).join('')}</div>`;
        }

        const totalFormatted = total.toLocaleString() + "đ";
        const tableSummaryText = `BÀN ${curTable || 1} (${totalQty} món)`;

        const lblSummary = document.getElementById('lblTableSummary');
        if (lblSummary) lblSummary.innerText = tableSummaryText;

        const lblTotalSum = document.getElementById('lblTotalSummary');
        if (lblTotalSum) lblTotalSum.innerText = totalFormatted;
    }

    function createKitchenOrderPayload(table, items, staffName) {
        return {
            type: 'kitchen',
            table,
            items: items.map(item => ({ ...item, sent: false, printedItem: false })),
            timestamp: Date.now(),
            printed: false,
            staffName,
            staff: staffName
        };
    }

    function handleConfirm() {
        if(!curTable) return;

        let tableData = tablesData[curTable];
        let items = tableData?.items || [];

        items.forEach(it => {
            if (it.sent === undefined) it.sent = true;
        });

        let newItems = items.filter(it => it.sent === false);

        if (newItems.length === 0) {
            alert("Không có món mới nào cần xác nhận in!");
            return;
        }

        db.ref('tables/'+curTable).update({status: 'red'});

        let staffName = "Admin";
        const myDevId = localStorage.getItem('uc_dev_id');
        if (myDevId && allDevicesData[myDevId] && allDevicesData[myDevId].name) {
            staffName = allDevicesData[myDevId].name;
        }

        if (isKitchenPrintEnabled) {
            db.ref('orders').push(createKitchenOrderPayload(curTable, newItems, staffName));
        }

        items.forEach(it => {
            it.sent = true;
        });

        db.ref('tables/' + curTable + '/items').set(items).then(() => {
            closeTableOrderView();
            renderTables();
        });
    }

    function setStatus(s) {
        if(!curTable) return;
        if(hasUnconfirmedItems()) {
            alert("Vui lòng bấm XÁC NHẬN đơn hàng trước khi bấm XONG HẾT!");
            return;
        }
        let items = tablesData[curTable].items || [];
        items.forEach(it => it.done = true);
        db.ref('tables/'+curTable).update({items: items, status: s});
        closeTableOrderView(true);
        renderTables();
    }

    function openPayModal() {
        if(!curTable || !tablesData[curTable]) return;
        if(!checkShiftRequired()) return;

        if(hasUnconfirmedItems()) {
            alert("Vui lòng bấm XÁC NHẬN đơn hàng trước khi thanh toán!");
            return;
        }

        const role = getUserRole();
        if (role === 'Phục vụ') {
            alert("Tài khoản của bạn có quyền phục vụ, không thể thực hiện chức năng thanh toán!");
            return;
        }

        const total = parseInt(document.getElementById('lblTotalSummary').innerText.replace(/\D/g,'')) || 0;
        document.getElementById('payTotal').innerText = total.toLocaleString() + "đ";
        document.getElementById('payModal').style.display = 'flex';
        setPayMethod('cash');
    }

    function handlePay(shouldPrint) {
        if(!checkShiftRequired()) return;
        const total = parseInt(document.getElementById('payTotal').innerText.replace(/\D/g,''));

        let staffName = "Admin";
        const myDevId = localStorage.getItem('uc_dev_id');
        if (myDevId && allDevicesData[myDevId] && allDevicesData[myDevId].name) {
            staffName = allDevicesData[myDevId].name;
        }

        let tableInfo = tablesData[curTable] || {};
        let startTimeDisplay = tableInfo.startTime ? (tableInfo.startTime.includes('T') ? new Date(tableInfo.startTime).toLocaleTimeString('vi-VN') : tableInfo.startTime) : new Date().toLocaleTimeString('vi-VN');
        let payTimeDisplay = new Date().toLocaleTimeString('vi-VN');

        const billData = {
            time: payTimeDisplay,
            startTime: startTimeDisplay,
            payTime: payTimeDisplay,
            table: curTable,
            total: total,
            method: payMethod,
            items: tableInfo.items || [],
            payStaff: staffName,
            payStaffId: myDevId || ''
        };

        let updates = {};
        updates['active_shift/history/' + Date.now()] = billData;
        updates['active_shift/revenue'] = (currentShift.revenue||0) + total;
        if(payMethod === 'cash') updates['active_shift/revenueCash'] = (currentShift.revenueCash||0) + total;
        else updates['active_shift/revenueTransfer'] = (currentShift.revenueTransfer||0) + total;

        db.ref().update(updates);

        if (shouldPrint) {
            let receiptPayload = {
                type: 'receipt',
                table: curTable,
                items: tableInfo.items || [],
                total: total,
                timestamp: Date.now(),
                printed: false,
                staffName: staffName,
                staff: staffName
            };
            db.ref('orders').push(receiptPayload);
        }

        db.ref('tables/'+curTable).remove();
        closeModal('payModal');
        closeTableOrderView();
        renderTables();
    }

    function printTempBill() {
        if (!curTable) return alert("Chưa chọn bàn!");
        const tableInfo = tablesData[curTable] || {};
        const items = tableInfo.items || [];
        if (items.length === 0) {
            return alert("Bàn " + curTable + " chưa có món nào để in tạm tính!");
        }

        let staffName = "Admin";
        const myDevId = localStorage.getItem('uc_dev_id');
        if (myDevId && allDevicesData && allDevicesData[myDevId] && allDevicesData[myDevId].name) {
            staffName = allDevicesData[myDevId].name;
        }

        let total = 0;
        items.forEach(it => { total += (it.price * it.qty); });

        let receiptPayload = {
            type: 'receipt',
            isTemp: true,
            table: curTable,
            items: items,
            total: total,
            timestamp: Date.now(),
            printed: false,
            staffName: staffName,
            staff: staffName
        };

        db.ref('orders').push(receiptPayload).then(() => {
            alert("Đã gửi yêu cầu in tạm tính Bàn " + curTable + " thành công!");
        }).catch(err => {
            alert("Lỗi khi gửi yêu cầu in tạm tính: " + err.message);
        });
    }

    function openQtyEdit(idx) {
        editIdx = idx; let it = tablesData[curTable].items[idx];
        document.getElementById('qtyName').innerText = it.fName;
        document.getElementById('qtyVal').innerText = it.qty;
        document.getElementById('editItemNote').value = it.note || '';
        const btnDone = document.getElementById('btnItemDone');
        if (btnDone) {
            if (it.done) {
                btnDone.innerText = 'ĐÃ XONG';
                btnDone.style.background = 'var(--success-gradient)';
            } else {
                btnDone.innerText = 'XONG';
                btnDone.style.background = 'var(--dark)';
            }
        }
        document.getElementById('qtyModal').style.display = 'flex';
    }
    function changeQty(v) { let q = parseInt(document.getElementById('qtyVal').innerText) + v; if(q >= 0) document.getElementById('qtyVal').innerText = q; }

    function saveItemEdit(reason) {
        if (curTable === null || editIdx === null) return;
        let items = tablesData[curTable].items || [];
        if (!items[editIdx]) return;

        let item = items[editIdx];
        let oldQty = item.qty || 1;
        let newQty = parseInt(document.getElementById('qtyVal').innerText) || 0;
        let addedNote = document.getElementById('editItemNote').value.trim();

        // YÊU CẦU 2: Chỉ món nào đã xác nhận/đã in (sent === true) khi xóa hoặc giảm mới cần nhập lý do
        if (item.sent && newQty < oldQty) {
            let isDelete = (newQty === 0);
            let promptMsg = isDelete ? `Nhập lý do xóa món ${item.fName}:` : `Nhập lý do giảm số lượng món ${item.fName} (${oldQty}x ➔ ${newQty}x):`;
            if (reason === undefined) {
                openActionReasonModal(
                    isDelete ? "Xóa món khỏi bill" : "Giảm số lượng món",
                    promptMsg,
                    isDelete ? "XÓA MÓN" : "CẬP NHẬT SỐ LƯỢNG",
                    submittedReason => saveItemEdit(submittedReason),
                    "Lỗi khi cập nhật món"
                );
                return;
            }
            if (!reason.trim()) {
                alert("Vui lòng nhập lý do!");
                return;
            }
            let actionTitle = isDelete ? "Xóa món" : "Giảm số lượng món";
            let detailsStr = isDelete ? `Xóa món ${item.fName} (SL cũ: ${oldQty}x) khỏi Bàn ${curTable}` : `Giảm món ${item.fName} từ ${oldQty}x ➔ ${newQty}x ở Bàn ${curTable}`;
            logEditHistory(actionTitle, detailsStr, reason.trim(), curTable);
        }

        if (newQty === 0) {
            items.splice(editIdx, 1);
            if (items.length === 0) {
                return db.ref('tables/' + curTable).remove().then(() => {
                    closeModal('qtyModal');
                    renderBill();
                    renderTables();
                }).catch(error => {
                    alert("Lỗi khi xóa món: " + error.message);
                });
            } else {
                return db.ref('tables/' + curTable).update({ items: items }).then(() => {
                    closeModal('qtyModal');
                    renderBill();
                }).catch(error => {
                    alert("Lỗi khi xóa món: " + error.message);
                });
            }
        }

        function applyNote(it, note) {
            it.note = note;
            if (note) {
                if (it.fName.includes(': ')) {
                    it.fName = it.fName.split(': ')[0] + ': ' + note;
                } else {
                    it.fName += `: ${note}`;
                }
            }
        }

        if (item.done) {
            if (newQty > oldQty) {
                applyNote(item, addedNote);
                let newItem = {
                    fName: item.fName,
                    price: item.price,
                    qty: newQty - oldQty,
                    done: false,
                    sent: false,
                    note: addedNote,
                    orderStaff: item.orderStaff || "Admin"
                };
                items.splice(editIdx + 1, 0, newItem);
            } else {
                item.qty = newQty;
                applyNote(item, addedNote);
                item.done = false;
            }
        } else {
            item.qty = newQty;
            applyNote(item, addedNote);
            item.done = false;
        }

        return db.ref('tables/' + curTable).update({ items: items }).then(() => {
            closeModal('qtyModal');
            renderBill();
        }).catch(error => {
            alert("Lỗi khi cập nhật món: " + error.message);
        });
    }

    function toggleItemDone(reason) {
        if (curTable === null || editIdx === null) return;
        let items = tablesData[curTable].items || [];
        if (!items[editIdx]) return;

        let item = items[editIdx];
        let oldQty = item.qty || 1;
        let newQty = parseInt(document.getElementById('qtyVal').innerText) || 0;
        let addedNote = document.getElementById('editItemNote').value.trim();

        // YÊU CẦU 2: Chỉ món đã xác nhận (sent === true) mới cần nhập lý do khi giảm/xóa
        if (item.sent && newQty < oldQty) {
            let isDelete = (newQty === 0);
            let promptMsg = isDelete ? `Nhập lý do xóa món ${item.fName}:` : `Nhập lý do giảm số lượng món ${item.fName} (${oldQty}x ➔ ${newQty}x):`;
            if (reason === undefined) {
                openActionReasonModal(
                    isDelete ? "Xóa món khỏi bill" : "Giảm số lượng món",
                    promptMsg,
                    isDelete ? "XÓA MÓN" : "CẬP NHẬT SỐ LƯỢNG",
                    submittedReason => toggleItemDone(submittedReason),
                    "Lỗi khi cập nhật món"
                );
                return;
            }
            if (!reason.trim()) {
                alert("Vui lòng nhập lý do!");
                return;
            }
            let actionTitle = isDelete ? "Xóa món" : "Giảm số lượng món";
            let detailsStr = isDelete ? `Xóa món ${item.fName} (SL cũ: ${oldQty}x) khỏi Bàn ${curTable}` : `Giảm món ${item.fName} từ ${oldQty}x ➔ ${newQty}x ở Bàn ${curTable}`;
            logEditHistory(actionTitle, detailsStr, reason.trim(), curTable);
        }

        if (newQty === 0) {
            items.splice(editIdx, 1);
            if (items.length === 0) {
                return db.ref('tables/' + curTable).remove().then(() => {
                    closeModal('qtyModal');
                    renderBill();
                    renderTables();
                }).catch(error => {
                    alert("Lỗi khi xóa món: " + error.message);
                });
            } else {
                return db.ref('tables/' + curTable).update({ items: items }).then(() => {
                    closeModal('qtyModal');
                    renderBill();
                }).catch(error => {
                    alert("Lỗi khi xóa món: " + error.message);
                });
            }
        }

        item.qty = newQty;
        item.note = addedNote;
        if (addedNote) {
            if (item.fName.includes(': ')) {
                item.fName = item.fName.split(': ')[0] + ': ' + addedNote;
            } else {
                item.fName += `: ${addedNote}`;
            }
        }
        item.done = !item.done;

        return db.ref('tables/' + curTable).update({ items: items }).then(() => {
            closeModal('qtyModal');
            renderBill();
        }).catch(error => {
            alert("Lỗi khi cập nhật món: " + error.message);
        });
    }

    function openMoveTable() {
        if(!curTable) return;
        currentMoveMode = 'move';
        updateMoveModeUI();
        document.getElementById('moveFrom').innerText = curTable;
        document.getElementById('moveTableModal').style.display = 'flex';
    }

    function setMoveMode(mode) {
        currentMoveMode = mode;
        updateMoveModeUI();
    }

    function tableHasBill(tableData) {
        return Boolean(tableData && Array.isArray(tableData.items) && tableData.items.some(item => item && Number(item.qty) > 0));
    }

    function populateMoveTableOptions() {
        const select = document.getElementById('selectToTable');
        select.innerHTML = '';
        let hasAvailableTarget = false;
        for (let tableId = 1; tableId <= 40; tableId++) {
            if (tableId === Number(curTable)) continue;
            const occupied = tableHasBill(tablesData[tableId]);
            const disabled = currentMoveMode === 'move' && occupied;
            if (!disabled) hasAvailableTarget = true;
            select.innerHTML += `<option value="${tableId}" ${disabled ? 'disabled' : ''}>Bàn ${tableId}${occupied ? ' — ĐANG CÓ BILL' : ''}</option>`;
        }
        if (!hasAvailableTarget) {
            select.innerHTML = '<option value="">Không có bàn trống để chuyển</option>';
            return;
        }
        if (!select.value || select.options[select.selectedIndex]?.disabled) {
            const firstAvailable = Array.from(select.options).find(option => !option.disabled);
            if (firstAvailable) select.value = firstAvailable.value;
        }
    }

    function updateMoveModeUI() {
        document.getElementById('modeMoveBtn').className = currentMoveMode === 'move' ? 'opt-btn active' : 'opt-btn';
        document.getElementById('modeMergeBtn').className = currentMoveMode === 'merge' ? 'opt-btn active' : 'opt-btn';
        document.getElementById('moveModalTitle').innerText = currentMoveMode === 'move' ? 'Chuyển bàn' : 'Gộp bàn';
        populateMoveTableOptions();
    }

    async function handleMoveOrMergeTable() {
        let targetTable = parseInt(document.getElementById('selectToTable').value);
        let sourceTable = curTable;
        if (!sourceTable || !targetTable) return;
        if (sourceTable === targetTable) return alert("Không thể chuyển hoặc gộp bàn vào chính bàn hiện tại.");

        let sourceData = tablesData[sourceTable] || {};
        let targetData = tablesData[targetTable] || {};

        if (currentMoveMode === 'move') {
            if (tableHasBill(targetData)) return alert("Bàn đích đang có bill. Vui lòng chọn bàn trống hoặc dùng chức năng gộp bàn.");
            const movedData = { ...sourceData, activityLog: { ...(sourceData.activityLog || {}) } };
            const moveActivityKey = db.ref(`tables/${targetTable}/activityLog`).push().key;
            movedData.activityLog[moveActivityKey] = createTableActivity('Chuyển bàn', `Chuyển bill từ bàn ${sourceTable} sang bàn ${targetTable}`, sourceTable, targetTable);
            try {
                const result = await db.ref('tables/' + targetTable).transaction(current => {
                    if (tableHasBill(current)) return;
                    return movedData;
                }, undefined, false);
                if (!result.committed) return alert("Bàn đích vừa được sử dụng. Bill chưa được chuyển; vui lòng chọn bàn khác.");
                await db.ref('tables/' + sourceTable).remove();
                closeModal('moveTableModal');
                closeTableOrderView(true);
                renderTables();
            } catch (error) {
                alert("Không thể chuyển bàn: " + (error.message || error));
            }
        } else {
            let sourceItems = sourceData.items || [];
            let targetItems = targetData.items || [];

            let mergedItems = targetItems.concat(sourceItems);
            let startTime = targetData.startTime || sourceData.startTime || new Date().toISOString();
            let startTimestamp = getTableStartTimestamp(targetData) || getTableStartTimestamp(sourceData) || Date.now();
            let status = (targetData.status === 'red' || sourceData.status === 'red') ? 'red' : (targetData.status || sourceData.status || 'white');
            let needsServing = targetData.needsServing || sourceData.needsServing || false;
            let activityLog = { ...(targetData.activityLog || {}), ...(sourceData.activityLog || {}) };
            const mergeActivityKey = db.ref(`tables/${targetTable}/activityLog`).push().key;
            activityLog[mergeActivityKey] = createTableActivity('Gộp bàn', `Gộp bill từ bàn ${sourceTable} vào bàn ${targetTable}`, sourceTable, targetTable);

            db.ref('tables/' + targetTable).set({
                items: mergedItems,
                startTime: startTime,
                startTimestamp: startTimestamp,
                status: status,
                needsServing: needsServing,
                activityLog: activityLog
            }).then(() => {
                return db.ref('tables/' + sourceTable).remove();
            }).then(() => {
                closeModal('moveTableModal');
                closeTableOrderView(true);
                renderTables();
            }).catch(error => alert("Không thể gộp bàn: " + (error.message || error)));
        }
    }

    function setPayMethod(m) {
        payMethod = m;
        document.getElementById('payCashBtn').className = m==='cash'?'opt-btn active':'opt-btn';
        document.getElementById('payTransferBtn').className = m==='transfer'?'opt-btn active':'opt-btn';
        document.getElementById('cashSection').style.display = m==='cash'?'block':'none';
        document.getElementById('transferSection').style.display = m==='transfer'?'block':'none';
        updateQRDisplay();
    }

    function updateShiftUI() {
        const s = document.getElementById('shiftSummary');
        const role = getUserRole();
        const btnOpen = document.getElementById('btnOpen');
        const btnClose = document.getElementById('btnClose');
        updateStoreAccessUI();

        if (currentShift) {
            if (role === 'Thu ngân') {
                s.innerHTML = `Ca đang mở từ: ${currentShift.start}<br><span style="font-size:12px;color:#718096;">Lịch sử thanh toán cá nhân hiển thị bên dưới.</span>`;
            } else {
                let staffRevenue = {};
                if (currentShift.history) {
                    Object.values(currentShift.history).forEach(bill => {
                        let staffName = bill.payStaff || bill.staff || "Chưa xác định";
                        if (!staffRevenue[staffName]) {
                            staffRevenue[staffName] = { total: 0, cash: 0, transfer: 0 };
                        }
                        let amt = bill.total || 0;
                        staffRevenue[staffName].total += amt;
                        if (bill.method === 'transfer') {
                            staffRevenue[staffName].transfer += amt;
                        } else {
                            staffRevenue[staffName].cash += amt;
                        }
                    });
                }

                let staffBreakdownHtml = "";
                Object.keys(staffRevenue).forEach(staff => {
                    let stat = staffRevenue[staff];
                    staffBreakdownHtml += `<div style="font-size:14px; font-weight:bold; color:var(--dark); margin-top:4px;">
                        • ${staff} : <span style="color:var(--dark);">${stat.total.toLocaleString()}đ</span>
                        <span style="font-size:12px; font-weight:normal; color:#555;">(💵 TM: <b style="color:var(--success);">${stat.cash.toLocaleString()}đ</b> | 💳 CK: <b style="color:var(--primary);">${stat.transfer.toLocaleString()}đ</b>)</span>
                    </div>`;
                });

                if (!staffBreakdownHtml) {
                    staffBreakdownHtml = `<div style="font-size:13px; color:gray; margin-top:3px;">Chưa có doanh thu theo nhân viên</div>`;
                }

                s.innerHTML = `Mở lúc: ${currentShift.start}<br>💵 TM: <b style="color:var(--success);">${(currentShift.revenueCash||0).toLocaleString()}đ</b> | 💳 CK: <b style="color:var(--primary);">${(currentShift.revenueTransfer||0).toLocaleString()}đ</b><br><br><b>Doanh thu theo nhân viên:</b><br>${staffBreakdownHtml}<br>Tổng doanh thu: <b style="color:var(--danger); font-size:20px; display:inline-block; margin-top:8px;">${(currentShift.revenue||0).toLocaleString()}đ</b>`;
            }
        } else {
            s.innerText = "Chưa mở ca";
        }

        if (btnOpen) {
            btnOpen.style.display = role === 'Quản lý' && !currentShift ? 'block' : 'none';
        }
        if (btnClose) {
            btnClose.style.display = role === 'Quản lý' && currentShift ? 'block' : 'none';
        }
    }

    function saveQR() {
        let u1 = document.getElementById('qrUrlInput').value.trim();
        db.ref('settings').update({
            qrUrl: u1
        }).then(() => alert("Đã lưu link ảnh QR thanh toán mặc định!"));
    }

    function showTab(id) {
        if (curTable && hasUnconfirmedItems()) {
            alert("Vui lòng bấm XÁC NHẬN đơn hàng trước khi chuyển trang!");
            return;
        }
        currentTab = id;
        document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.m-btn').forEach(b => b.classList.remove('active'));
        const tabEl = document.getElementById('tab-'+id);
        if(tabEl) tabEl.classList.add('active');
        if(document.getElementById('btn-tab-'+id)) document.getElementById('btn-tab-'+id).classList.add('active');
        if(id === 'store') openStoreScreen('home');
        else if(id === 'admin') openAdminScreen('home');

        if(id === 'tables') {
            closeTableOrderView(true);
            renderTables();
        } else if(id === 'pos') {
            showTab('tables');
        } else if(id === 'tasks') {
            initTasksTab();
        }
    }

    function closeModal(id) { document.getElementById(id).style.display='none'; }
    function updateOptUI() { document.getElementById('optNong').className = curType==='Nóng'?'opt-btn active':'opt-btn'; document.getElementById('optDa').className = curType==='Đá'?'opt-btn active':'opt-btn'; }
    function calcChange() { let t = parseInt(document.getElementById('payTotal').innerText.replace(/\D/g,'')), c = parseInt(document.getElementById('cashIn').value)||0; document.getElementById('cashChange').innerText = (c-t>0?(c-t).toLocaleString():0)+"đ"; }

    function addMenu() {
        const n = document.getElementById('inName').value;
        const p = parseInt(document.getElementById('inPrice').value);
        const c = document.getElementById('inCategory').value || 'Khác';
        const imageUrl = normalizeCustomerImageUrl(document.getElementById('inCustomerImageUrl').value);
        const hc = document.getElementById('inHasHotCold').checked;
        if (document.getElementById('inCustomerImageUrl').value.trim() && !imageUrl) {
            return alert("Link ảnh phải là địa chỉ http hoặc https hợp lệ!");
        }
        if(n && p) {
            db.ref('menu').push({name:n, price:p, category: c, hasHotCold: hc, soldOut: false, customerImageUrl: imageUrl});
            document.getElementById('inName').value='';
            document.getElementById('inPrice').value='';
            document.getElementById('inCategory').value='';
            document.getElementById('inCustomerImageUrl').value='';
            document.getElementById('inHasHotCold').checked = true;
        }
    }

    function normalizeCustomerImageUrl(value) {
        const url = String(value || '').trim();
        if (!url) return '';
        try {
            const parsed = new URL(url);
            if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
            if (parsed.hostname.toLowerCase() === 'drive.google.com') {
                const pathMatch = parsed.pathname.match(/\/(?:file\/)?d\/([^/]+)/);
                const fileId = parsed.searchParams.get('id') || (pathMatch && pathMatch[1]);
                if (fileId) return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w1000`;
            }
            return parsed.href;
        } catch (error) {
            return '';
        }
    }

    function renderCustomerMenuSettings() {
        const list = document.getElementById('customerMenuSettingsList');
        if (!list) return;
        const entries = Object.entries(menuData || {});
        if (!entries.length) {
            list.innerHTML = '<p style="text-align:center; color:#718096;">Menu chưa có món.</p>';
            return;
        }

        list.innerHTML = '<h3 style="margin-top:0;">🖼️ Ảnh món trong menu QR</h3>' + entries.map(([key, item]) => {
            const imageUrl = normalizeCustomerImageUrl(item.customerImageUrl);
            return `<div style="display:grid; grid-template-columns:64px minmax(0,1fr); gap:10px; align-items:center; padding:12px 0; border-top:1px solid #eee;">
                ${imageUrl ? `<img src="${escapeTableActivity(imageUrl)}" alt="" style="width:64px; height:64px; object-fit:cover; border-radius:9px;" onerror="this.style.display='none'">` : '<div style="display:grid; width:64px; height:64px; place-items:center; border-radius:9px; background:#f1f3f5;">☕</div>'}
                <div style="min-width:0;">
                    <b>${escapeTableActivity(item.name || '')}</b>
                    <small style="display:block; color:#718096; margin:3px 0 7px;">${(Number(item.price) || 0).toLocaleString()}đ${item.soldOut ? ' · Đã báo hết' : ''}</small>
                    <input id="customerImageUrl-${escapeTableActivity(key)}" type="url" value="${escapeTableActivity(item.customerImageUrl || '')}" placeholder="Link ảnh https://..." style="width:100%; padding:10px; border:1px solid #ddd; border-radius:8px; background:white;">
                    <small style="display:block; margin-top:5px; color:#718096;">Ảnh Google Drive cần bật chia sẻ “Bất kỳ ai có liên kết” ở chế độ Người xem.</small>
                    <button onclick="saveCustomerMenuImage('${escapeTableActivity(key)}')" style="margin-top:7px; padding:8px 12px; border:0; border-radius:7px; background:var(--primary); color:white; font-weight:bold;">LƯU ẢNH</button>
                </div>
            </div>`;
        }).join('');
    }

    function saveCustomerMenuImage(key) {
        const item = menuData[key];
        const input = document.getElementById('customerImageUrl-' + key);
        if (!item || !input) return;
        const imageUrl = normalizeCustomerImageUrl(input.value);
        if (input.value.trim() && !imageUrl) return alert("Link ảnh phải là địa chỉ http hoặc https hợp lệ!");
        db.ref('menu/' + key).update({ customerImageUrl: imageUrl }).then(() => {
            alert("Đã cập nhật ảnh menu khách.");
        }).catch(error => {
            alert("Không thể cập nhật ảnh: " + error.message);
            console.error('Không thể cập nhật ảnh menu khách:', error);
        });
    }

    function renderAdminMenu() {
        const d = document.getElementById('adminMenu'); d.innerHTML = '';
        Object.keys(menuData).forEach(k => {
            let item = menuData[k];
            let cat = item.category || 'Khác';
            let isSoldOut = item.soldOut || false;
            let hcText = item.hasHotCold !== false ? ' (Có Nóng/Đá)' : ' (Không Nóng/Đá)';

            d.innerHTML += `<div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border-bottom:1px solid #eee; background: white; margin-bottom: 5px; border-radius: 8px;">
                <div>
                    <b>${item.name}</b> ${isSoldOut ? '<span style="color:var(--danger); font-size:11px;">(Đã báo hết)</span>' : ''}<br>
                    <small style="color:gray;">Nhóm: ${cat} - ${(item && typeof item.price === "number") ? item.price.toLocaleString() + "đ" : ""} ${hcText}</small>
                </div>
                <div style="display:flex; gap:5px;">
                    <button onclick="toggleSoldOut('${k}', ${!isSoldOut})" style="color:white; background:${isSoldOut ? 'var(--success)' : 'var(--warning)'}; border:none; border-radius:6px; padding:6px 10px; font-weight:bold; font-size:11px;">${isSoldOut ? 'Mở lại' : 'Báo hết'}</button>
                    <button onclick="openEditMenu('${k}')" style="color:white; background:var(--dark); border:none; border-radius:6px; padding:6px 10px; font-weight:bold; font-size:11px;">Sửa</button>
                    <button onclick="db.ref('menu/${k}').remove()" style="color:white; background:var(--danger); border:none; border-radius:6px; padding:6px 10px; font-weight:bold; font-size:11px;">Xóa</button>
                </div>
            `;
        });
    }

    function toggleSoldOut(key, status) {
        db.ref('menu/' + key).update({ soldOut: status });
    }

    function openEditMenu(key) {
        let item = menuData[key];
        document.getElementById('editMenuKey').value = key;
        document.getElementById('editMenuName').value = item.name;
        document.getElementById('editMenuPrice').value = item.price;
        document.getElementById('editMenuCategory').value = item.category || 'Khác';
        document.getElementById('editMenuImageUrl').value = item.customerImageUrl || '';
        document.getElementById('editMenuHasHotCold').checked = item.hasHotCold !== false;
        document.getElementById('editMenuModal').style.display = 'flex';
    }

    function saveEditMenu() {
        let key = document.getElementById('editMenuKey').value;
        let n = document.getElementById('editMenuName').value;
        let p = parseInt(document.getElementById('editMenuPrice').value);
        let c = document.getElementById('editMenuCategory').value || 'Khác';
        let imageUrl = normalizeCustomerImageUrl(document.getElementById('editMenuImageUrl').value);
        let hc = document.getElementById('editMenuHasHotCold').checked;
        if (document.getElementById('editMenuImageUrl').value.trim() && !imageUrl) {
            return alert("Link ảnh phải là địa chỉ http hoặc https hợp lệ!");
        }
        if(n && p) {
            db.ref('menu/' + key).update({name: n, price: p, category: c, hasHotCold: hc, customerImageUrl: imageUrl}).then(() => {
                closeModal('editMenuModal');
            });
        } else {
            alert("Vui lòng nhập đủ Tên và Giá!");
        }
    }

    let activeTaskListenerRef = null;

    function initTasksTab() {
        const role = getUserRole();

        if (role === 'Quản lý') {
            document.getElementById('managerTaskArea').style.display = 'block';
            document.getElementById('employeeTaskArea').style.display = 'none';
            updateTasksViewDropdown();
            loadTasksForManager();
        } else {
            document.getElementById('managerTaskArea').style.display = 'none';
            document.getElementById('employeeTaskArea').style.display = 'block';
            loadTasksForEmployee();
        }
    }

    function updateTasksViewDropdown() {
        const select = document.getElementById('taskEmployeeSelect');
        if (!select) return;
        const currentSelected = select.value;
        select.innerHTML = '';

        Object.keys(allDevicesData).forEach(key => {
            select.innerHTML += `<option value="${key}">👤 ${allDevicesData[key].name} (${allDevicesData[key].role || 'Phục vụ'})</option>`;
        });

        if (currentSelected && allDevicesData[currentSelected]) {
            select.value = currentSelected;
        }
    }

    function loadTasksForManager() {
        const targetEmployeeKey = document.getElementById('taskEmployeeSelect').value;
        const container = document.getElementById('managerTaskListContainer');
        container.innerHTML = '';

        if(activeTaskListenerRef) activeTaskListenerRef.off();
        if(!targetEmployeeKey) {
            container.innerHTML = '<p style="color:gray; text-align:center; font-size:13px;">Vui lòng chọn hoặc đăng ký nhân viên trước.</p>';
            return;
        }

        activeTaskListenerRef = db.ref('tasks/' + targetEmployeeKey);
        activeTaskListenerRef.on('value', s => {
            const tasks = s.val() || {};

            let hasUpdates = false;
            let updates = {};
            Object.keys(tasks).forEach(taskId => {
                let t = tasks[taskId];
                if (t.frequency > 0 && t.done && t.dueDate && Date.now() > t.dueDate) {
                    updates[`${taskId}/done`] = false;
                    let nextDue = t.dueDate;
                    while (nextDue < Date.now()) nextDue += t.frequency * 86400000;
                    updates[`${taskId}/dueDate`] = nextDue;
                    hasUpdates = true;
                }
            });

            if (hasUpdates) {
                db.ref('tasks/' + targetEmployeeKey).update(updates);
                return;
            }

            container.innerHTML = '';
            if(Object.keys(tasks).length === 0) {
                container.innerHTML = '<p style="color:gray; text-align:center; font-size:13px;">Nhân viên này chưa có việc nào được giao.</p>';
                return;
            }

            Object.keys(tasks).forEach(taskId => {
                const task = tasks[taskId];
                let textClass = 'task-text';

                let isOverdue = task.dueDate && Date.now() > task.dueDate && !task.done;
                if(task.important || isOverdue) textClass += ' task-important';
                if(task.done) textClass += ' task-done-text';

                let extraBadge = isOverdue ? `<span style="color:var(--danger); font-size:11px; margin-left:5px; font-weight:bold;">(Quá hạn)</span>` : '';

                container.innerHTML += `
                    <div class="task-card">
                        <div style="display:flex; align-items:center; gap:12px;">
                            <input type="checkbox" ${task.done ? 'checked' : ''} disabled style="width:20px; height:20px; accent-color: var(--primary);">
                            <span class="${textClass}">${task.text} ${extraBadge}</span>
                        </div>
                        <button onclick="deleteTaskByManager('${targetEmployeeKey}', '${taskId}')" style="background:var(--danger-gradient); color:white; border:none; padding:6px 12px; border-radius:6px; font-size:11px; font-weight:bold; cursor:pointer;">XÓA</button>
                    </div>
                `;
            });
        });
    }

    function addTaskByManager() {
        const targetEmployeeKey = document.getElementById('taskEmployeeSelect').value;
        const content = document.getElementById('taskContentInput').value.trim();
        const isImportant = document.getElementById('taskImportantInput').checked;
        const freq = parseInt(document.getElementById('taskFrequency').value);

        if(!targetEmployeeKey) return alert("Chưa chọn nhân viên nhận việc!");
        if(!content) return alert("Vui lòng điền nội dung công việc!");

        let dueDate = 0;
        if (freq > 0) {
            let d = new Date();
            d.setHours(23, 59, 59, 999);
            dueDate = d.getTime() + ((freq - 1) * 86400000);
        }

        db.ref('tasks/' + targetEmployeeKey).push({
            text: content,
            important: isImportant,
            frequency: freq,
            dueDate: dueDate,
            done: false,
            assignedAt: new Date().toLocaleString('vi-VN')
        }).then(() => {
            document.getElementById('taskContentInput').value = '';
            document.getElementById('taskImportantInput').checked = false;
            document.getElementById('taskFrequency').value = '0';
        });
    }

    function deleteTaskByManager(employeeKey, taskId) {
        if(confirm("Bạn có chắc chắn muốn xóa bỏ công việc này?")) {
            db.ref(`tasks/${employeeKey}/${taskId}`).remove();
        }
    }

    function openTransferTaskModal() {
        const targetId = document.getElementById('taskEmployeeSelect').value;
        if(!targetId) return alert("Vui lòng đăng ký và chọn nhân viên sẽ NHẬN việc trước!");

        document.getElementById('transferTargetName').innerText = allDevicesData[targetId].name;

        const sourceSelect = document.getElementById('transferSourceSelect');
        sourceSelect.innerHTML = '<option value="">-- Chọn nhân viên để lấy việc --</option>';

        Object.keys(allDevicesData).forEach(key => {
            if (key !== targetId) {
                sourceSelect.innerHTML += `<option value="${key}">${allDevicesData[key].name}</option>`;
            }
        });

        document.getElementById('transferTaskModal').style.display = 'flex';
    }

    function executeTaskTransfer() {
        const targetId = document.getElementById('taskEmployeeSelect').value;
        const sourceId = document.getElementById('transferSourceSelect').value;

        if(!sourceId) return alert("Vui lòng chọn nhân viên nguồn!");

        db.ref('tasks/' + sourceId).once('value').then(snapshot => {
            const sourceTasks = snapshot.val();
            if(!sourceTasks) {
                alert("Nhân viên này không có công việc nào để chuyển!");
                return;
            }

            if(confirm(`Xác nhận chuyển toàn bộ việc? Việc của nhân viên cũ sẽ bị xóa hết.`)) {
                let updates = {};

                Object.keys(sourceTasks).forEach(taskId => {
                    let newKey = db.ref().child(`tasks/${targetId}`).push().key;
                    updates[`tasks/${targetId}/${newKey}`] = sourceTasks[taskId];
                    updates[`tasks/${sourceId}/${taskId}`] = null;
                });

                db.ref().update(updates).then(() => {
                    alert("Chuyển việc thành công!");
                    closeModal('transferTaskModal');
                    loadTasksForManager();
                });
            }
        });
    }

    function loadTasksForEmployee() {
        const myDevId = localStorage.getItem('uc_dev_id');
        const container = document.getElementById('employeeTaskListContainer');
        container.innerHTML = '';

        if(activeTaskListenerRef) activeTaskListenerRef.off();
        if(!myDevId) return;

        activeTaskListenerRef = db.ref('tasks/' + myDevId);
        activeTaskListenerRef.on('value', s => {
            const tasks = s.val() || {};

            let hasUpdates = false;
            let updates = {};
            Object.keys(tasks).forEach(taskId => {
                let t = tasks[taskId];
                if (t.frequency > 0 && t.done && t.dueDate && Date.now() > t.dueDate) {
                    updates[`${taskId}/done`] = false;
                    let nextDue = t.dueDate;
                    while (nextDue < Date.now()) nextDue += t.frequency * 86400000;
                    updates[`${taskId}/dueDate`] = nextDue;
                    hasUpdates = true;
                }
            });

            if (hasUpdates) {
                db.ref('tasks/' + myDevId).update(updates);
                return;
            }

            container.innerHTML = '';
            if(Object.keys(tasks).length === 0) {
                container.innerHTML = '<div style="text-align:center; padding:30px 10px; background:white; border-radius:15px; box-shadow:0 4px 10px rgba(0,0,0,0.05);"><h3 style="color:var(--success); margin:0 0 10px 0;">🎉 Tuyệt vời!</h3><p style="color:gray; font-size:14px; margin:0;">Bạn không có việc nào cần xử lý lúc này.</p></div>';
                return;
            }

            Object.keys(tasks).forEach(taskId => {
                const task = tasks[taskId];
                let textClass = 'task-text';

                let isOverdue = task.dueDate && Date.now() > task.dueDate && !task.done;
                if(task.important || isOverdue) textClass += ' task-important';
                if(task.done) textClass += ' task-done-text';

                let extraBadge = isOverdue ? `<span style="color:var(--danger); font-size:11px; margin-left:5px; font-weight:bold;">(Quá hạn)</span>` : '';

                container.innerHTML += `
                    <div class="task-card" style="justify-content: flex-start; gap:15px; padding:18px;">
                        <input type="checkbox" ${task.done ? 'checked' : ''} onchange="toggleTaskStatus('${taskId}', this.checked, ${task.dueDate || 0}, ${task.frequency || 0})" style="width:24px; height:24px; cursor:pointer; accent-color: var(--primary);">
                        <span class="${textClass}">${task.text} ${extraBadge}</span>
                    </div>
                `;
            });
        });
    }

    function toggleTaskStatus(taskId, isChecked, currentDueDate, freq) {
        const myDevId = localStorage.getItem('uc_dev_id');
        if(!myDevId) return;

        let updates = { done: isChecked };

        if (isChecked && freq > 0 && currentDueDate > 0 && Date.now() > currentDueDate) {
            let d = new Date();
            d.setHours(23, 59, 59, 999);
            updates.dueDate = d.getTime();
        }

        db.ref(`tasks/${myDevId}/${taskId}`).update(updates);
    }

    let targetServeTable = null;
    const serveTapTimers = {};
    const serveTogglePending = {};

    function handleServeTap(tableId) {
        if (serveTogglePending[tableId]) return;
        if (serveTapTimers[tableId]) {
            clearTimeout(serveTapTimers[tableId]);
            delete serveTapTimers[tableId];
            serveTogglePending[tableId] = true;
            const needsServing = !Boolean(tablesData[tableId] && tablesData[tableId].needsServing);
            db.ref('tables/' + tableId).update({ needsServing: needsServing }).then(() => {
                delete serveTogglePending[tableId];
            }).catch(error => {
                delete serveTogglePending[tableId];
                alert("Không thể cập nhật trạng thái bưng nước: " + (error.message || error));
            });
            return;
        }
        serveTapTimers[tableId] = setTimeout(() => {
            delete serveTapTimers[tableId];
        }, 400);
    }

    function openServeModal(tableId) {
        targetServeTable = tableId;
        document.getElementById('serveTableId').innerText = tableId;
        document.getElementById('serveModal').style.display = 'flex';
    }

    function setServeStatus(needsServing) {
        if(!targetServeTable) return;
        db.ref('tables/' + targetServeTable).update({ needsServing: needsServing }).then(() => {
            closeModal('serveModal');
        });
    }

    document.addEventListener("visibilitychange", function() {
        if (document.visibilityState === 'hidden') {
            firebase.database().goOffline();
        } else {
            firebase.database().goOnline();
        }
    });

</script>
</body>
</html>
