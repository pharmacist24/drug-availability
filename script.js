/* ============================================
   RESET & BASE STYLES
   ============================================ */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    /* Primary Colors */
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    --dark-gradient: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);

    /* Status Colors */
    --available-gradient: linear-gradient(135deg, #00b09b 0%, #96c93d 100%);
    --not-available-gradient: linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%);
    --emergency-gradient: linear-gradient(135deg, #f7971e 0%, #ffd200 100%);
    --consultative-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

    /* Background Colors */
    --bg-primary: #f8f9fa;
    --bg-secondary: #ffffff;
    --bg-card: linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%);

    /* Text Colors */
    --text-primary: #2d3748;
    --text-secondary: #718096;
    --text-light: #a0aec0;

    /* Border Colors */
    --border-light: #e2e8f0;
    --border-medium: #cbd5e0;

    /* Shadows */
    --shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.05);
    --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07);
    --shadow-lg: 0 10px 25px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 20px 40px rgba(0, 0, 0, 0.15);

    /* Border Radius */
    --radius-sm: 8px;
    --radius-md: 12px;
    --radius-lg: 16px;
    --radius-xl: 20px;

    /* Transitions */
    --transition-fast: 0.2s ease;
    --transition-normal: 0.3s ease;
    --transition-slow: 0.5s ease;
}

body {
    font-family: 'Cairo', sans-serif;
    background: var(--bg-primary);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    color: var(--text-primary);
    line-height: 1.6;
}

.container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 1.5rem;
}

/* ============================================
   HEADER
   ============================================ */
.header {
    background: var(--primary-gradient);
    box-shadow: var(--shadow-lg);
    position: sticky;
    top: 0;
    z-index: 1000;
    padding: 1.5rem 0;
    backdrop-filter: blur(10px);
}

.header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
}

.logo-section {
    display: flex;
    align-items: center;
    gap: 1.25rem;
}

.logo-icon {
    width: 70px;
    height: 70px;
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
    border-radius: var(--radius-lg);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    color: white;
    box-shadow: var(--shadow-md);
}

.logo-text {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.hospital-name {
    font-size: 1.5rem;
    font-weight: 800;
    color: white;
    margin: 0;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    letter-spacing: 0.5px;
}

.department-name {
    font-size: 1.1rem;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.95);
    margin: 0;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.system-name {
    font-size: 0.85rem;
    color: rgba(255, 255, 255, 0.85);
    font-weight: 500;
    margin: 0;
}

/* Buttons */
.btn {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: var(--radius-md);
    font-family: inherit;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all var(--transition-normal);
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    box-shadow: var(--shadow-md);
}

.btn:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
}

.btn:active {
    transform: translateY(0);
}

.btn-refresh {
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
    color: white;
    border: 2px solid rgba(255, 255, 255, 0.3);
}

.btn-refresh:hover {
    background: rgba(255, 255, 255, 0.3);
}

.btn-refresh i {
    transition: transform var(--transition-normal);
}

.btn-refresh:hover i {
    transform: rotate(180deg);
}

.btn-text {
    display: inline;
}

/* ============================================
   STATS GRID
   ============================================ */
.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin: 2rem 0;
}

.stat-card {
    background: var(--bg-secondary);
    border-radius: var(--radius-lg);
    padding: 1.5rem;
    display: flex;
    align-items: center;
    gap: 1.25rem;
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
    position: relative;
    overflow: hidden;
}

.stat-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
}

.stat-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
}

.stat-card.stat-available::before {
    background: var(--available-gradient);
}

.stat-card.stat-not-available::before {
    background: var(--not-available-gradient);
}

.stat-card.stat-emergency::before {
    background: var(--emergency-gradient);
}

.stat-card.stat-consultative::before {
    background: var(--consultative-gradient);
}

.stat-icon {
    width: 60px;
    height: 60px;
    border-radius: var(--radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.8rem;
    flex-shrink: 0;
}

.stat-available .stat-icon {
    background: var(--available-gradient);
    color: white;
}

.stat-not-available .stat-icon {
    background: var(--not-available-gradient);
    color: white;
}

.stat-emergency .stat-icon {
    background: var(--emergency-gradient);
    color: white;
}

.stat-consultative .stat-icon {
    background: var(--consultative-gradient);
    color: white;
}

.stat-info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.stat-number {
    font-size: 2rem;
    font-weight: 800;
    line-height: 1;
}

.stat-available .stat-number {
    background: var(--available-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.stat-not-available .stat-number {
    background: var(--not-available-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.stat-emergency .stat-number {
    background: var(--emergency-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.stat-consultative .stat-number {
    background: var(--consultative-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.stat-label {
    font-size: 0.875rem;
    color: var(--text-secondary);
    font-weight: 500;
}

/* ============================================
   SEARCH SECTION
   ============================================ */
.search-section {
    margin-bottom: 2rem;
}

.search-wrapper {
    position: relative;
    max-width: 600px;
    margin: 0 auto;
}

.search-icon {
    position: absolute;
    right: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--text-light);
    font-size: 1.25rem;
    pointer-events: none;
}

.search-input {
    width: 100%;
    padding: 1rem 3.5rem 1rem 1.5rem;
    border: 2px solid var(--border-light);
    border-radius: var(--radius-xl);
    font-size: 1.1rem;
    font-family: inherit;
    background: var(--bg-secondary);
    box-shadow: var(--shadow-md);
    transition: all var(--transition-normal);
}

.search-input:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
}

.search-input::placeholder {
    color: var(--text-light);
}

/* ============================================
   DRUGS LIST
   ============================================ */
.drugs-list-container {
    background: var(--bg-secondary);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
    overflow: hidden;
    margin-bottom: 2rem;
}

.drugs-list-header {
    display: grid;
    grid-template-columns: 80px 1fr 180px;
    gap: 1.5rem;
    padding: 1.25rem 1.5rem;
    background: var(--primary-gradient);
    color: white;
    font-weight: 700;
    font-size: 1rem;
    border-bottom: 2px solid var(--border-light);
}

.list-header-col {
    display: flex;
    align-items: center;
}

.drugs-list {
    max-height: 600px;
    overflow-y: auto;
}

.drugs-list::-webkit-scrollbar {
    width: 8px;
}

.drugs-list::-webkit-scrollbar-track {
    background: var(--bg-primary);
}

.drugs-list::-webkit-scrollbar-thumb {
    background: var(--border-medium);
    border-radius: 4px;
}

.drugs-list::-webkit-scrollbar-thumb:hover {
    background: #667eea;
}

.drug-row {
    display: grid;
    grid-template-columns: 80px 1fr 180px;
    gap: 1.5rem;
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border-light);
    transition: all var(--transition-fast);
    align-items: center;
}

.drug-row:last-child {
    border-bottom: none;
}

.drug-row:hover {
    background: rgba(102, 126, 234, 0.05);
}

.drug-id {
    font-size: 1rem;
    font-weight: 700;
    color: var(--text-light);
    background: var(--bg-primary);
    padding: 0.5rem 0.75rem;
    border-radius: var(--radius-sm);
    text-align: center;
    min-width: 60px;
}

.drug-name {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--text-primary);
    line-height: 1.5;
    word-break: break-word;
    dir: ltr;
}

.drug-status-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.625rem 1rem;
    border-radius: var(--radius-md);
    font-size: 0.9rem;
    font-weight: 600;
    color: white;
    white-space: nowrap;
}

.drug-status-badge.status-available {
    background: var(--available-gradient);
}

.drug-status-badge.status-not-available {
    background: var(--not-available-gradient);
}

.drug-status-badge.status-emergency {
    background: var(--emergency-gradient);
}

.drug-status-badge.status-consultative {
    background: var(--consultative-gradient);
}

/* ============================================
   LOADING INDICATOR
   ============================================ */
.loading {
    text-align: center;
    padding: 4rem 2rem;
}

.spinner {
    width: 60px;
    height: 60px;
    border: 4px solid rgba(102, 126, 234, 0.2);
    border-top-color: #667eea;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 1.5rem;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

.loading p {
    color: var(--text-secondary);
    font-size: 1.1rem;
    font-weight: 500;
}

/* ============================================
   NO RESULTS
   ============================================ */
.no-results {
    text-align: center;
    padding: 4rem 2rem;
    color: var(--text-secondary);
}

.no-results i {
    font-size: 4rem;
    color: var(--text-light);
    margin-bottom: 1rem;
    display: block;
}

.no-results p {
    font-size: 1.25rem;
    font-weight: 500;
}

/* ============================================
   TOAST NOTIFICATION
   ============================================ */
.toast {
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%) translateY(100px);
    background: white;
    color: var(--text-primary);
    padding: 1rem 2rem;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-xl);
    opacity: 0;
    transition: all var(--transition-normal);
    z-index: 2000;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-width: 300px;
}

.toast.active {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
}

.toast.success .toast-icon {
    color: #00b09b;
}

.toast.error .toast-icon {
    color: #ff416c;
}

.toast-icon {
    font-size: 1.5rem;
}

#toastMessage {
    font-weight: 600;
}

/* ============================================
   FOOTER
   ============================================ */
.footer {
    background: var(--dark-gradient);
    color: white;
    padding: 1.5rem 0;
    margin-top: auto;
    box-shadow: 0 -4px 6px rgba(0, 0, 0, 0.05);
}

.footer p {
    text-align: center;
    font-size: 0.9rem;
    font-weight: 500;
    opacity: 0.9;
}

/* ============================================
   RESPONSIVE DESIGN
   ============================================ */
@media (max-width: 768px) {
    .container {
        padding: 0 1rem;
    }

    .header {
        padding: 0.75rem 0;
    }

    .header-content {
        flex-direction: column;
        text-align: center;
        gap: 0.5rem;
    }

    .logo-section {
        flex-direction: row;
        gap: 0.75rem;
        align-items: center;
        justify-content: center;
    }

    .logo-icon {
        width: 40px;
        height: 40px;
        font-size: 1.2rem;
    }

    .logo-text {
        gap: 0.1rem;
    }

    .hospital-name {
        font-size: 1rem;
        line-height: 1.2;
    }

    .department-name {
        font-size: 0.85rem;
        line-height: 1.2;
    }

    .system-name {
        font-size: 0.7rem;
        line-height: 1.2;
    }

    .btn {
        width: 100%;
        justify-content: center;
        padding: 0.625rem 1rem;
        font-size: 0.9rem;
    }

    .btn-text {
        display: none;
    }

    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 0.5rem;
        margin: 1rem 0;
    }

    .stat-card {
        padding: 0.5rem 0.75rem;
        gap: 0.5rem;
    }

    .stat-card::before {
        height: 2px;
    }

    .stat-icon {
        width: 32px;
        height: 32px;
        font-size: 0.9rem;
    }

    .stat-number {
        font-size: 1.25rem;
    }

    .stat-label {
        font-size: 0.65rem;
    }

    .drugs-list-header {
        grid-template-columns: 60px 1fr 120px;
        gap: 1rem;
        padding: 1rem;
        font-size: 0.9rem;
    }

    .drug-row {
        grid-template-columns: 60px 1fr 120px;
        gap: 1rem;
        padding: 1rem;
    }

    .drug-name {
        font-size: 1rem;
    }

    .drug-status-badge {
        padding: 0.5rem 0.75rem;
        font-size: 0.8rem;
    }

    .search-input {
        padding: 0.875rem 3rem 0.875rem 1.25rem;
        font-size: 1rem;
    }

    .toast {
        left: 1rem;
        right: 1rem;
        transform: translateY(100px);
        min-width: auto;
    }

    .toast.active {
        transform: translateY(0);
    }
}

@media (max-width: 480px) {
    .header {
        padding: 0.5rem 0;
    }

    .header-content {
        gap: 0.4rem;
    }

    .logo-section {
        gap: 0.5rem;
    }

    .logo-icon {
        width: 36px;
        height: 36px;
        font-size: 1rem;
    }

    .hospital-name {
        font-size: 0.9rem;
    }

    .department-name {
        font-size: 0.75rem;
    }

    .system-name {
        font-size: 0.65rem;
    }

    .btn {
        padding: 0.5rem 1rem;
        font-size: 0.875rem;
    }

    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 0.375rem;
        margin: 0.75rem 0;
    }

    .stat-card {
        flex-direction: row;
        text-align: left;
        gap: 0.5rem;
        padding: 0.5rem;
    }

    .stat-card::before {
        height: 2px;
    }

    .stat-icon {
        width: 28px;
        height: 28px;
        font-size: 0.8rem;
    }

    .stat-number {
        font-size: 1.1rem;
    }

    .stat-label {
        font-size: 0.6rem;
    }

    .drugs-list-header {
        grid-template-columns: 50px 1fr;
        gap: 0.75rem;
    }

    .list-header-col.list-status {
        display: none;
    }

    .drug-row {
        grid-template-columns: 50px 1fr;
        gap: 0.75rem;
    }

    .drug-id {
        font-size: 0.875rem;
        padding: 0.375rem 0.5rem;
        min-width: 50px;
    }

    .drug-status {
        grid-column: 1 / -1;
        margin-top: 0.5rem;
    }

    .drug-status-badge {
        width: 100%;
        justify-content: center;
    }
}

/* ============================================
   ANIMATIONS
   ============================================ */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.drug-row {
    animation: fadeIn 0.3s ease forwards;
}

.drug-row:nth-child(1) { animation-delay: 0.02s; }
.drug-row:nth-child(2) { animation-delay: 0.04s; }
.drug-row:nth-child(3) { animation-delay: 0.06s; }
.drug-row:nth-child(4) { animation-delay: 0.08s; }
.drug-row:nth-child(5) { animation-delay: 0.10s; }
.drug-row:nth-child(6) { animation-delay: 0.12s; }
.drug-row:nth-child(7) { animation-delay: 0.14s; }
.drug-row:nth-child(8) { animation-delay: 0.16s; }
.drug-row:nth-child(9) { animation-delay: 0.18s; }
.drug-row:nth-child(10) { animation-delay: 0.20s; }

@keyframes pulse {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.05);
    }
}

.btn-refresh:active {
    animation: pulse 0.3s ease;
}
