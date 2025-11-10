// TEMPLE Platform - Main JavaScript
class TemplePlatform {
    constructor() {
        this.balances = {
            usdt: 15420.50,
            usdc: 8932.75,
            dai: 5675.25
        };
        this.transactions = [
            { id: 1, type: 'deposit', amount: 5000, currency: 'USDT', status: 'completed', date: '2024-01-15', description: 'Deposit from Binance' },
            { id: 2, type: 'card_payment', amount: -245.67, currency: 'USD', status: 'completed', date: '2024-01-14', description: 'Amazon Purchase - Card ****1234' },
            { id: 3, type: 'withdrawal', amount: -1000, currency: 'USDC', status: 'completed', date: '2024-01-13', description: 'Withdrawal to Coinbase' },
            { id: 4, type: 'card_payment', amount: -89.99, currency: 'USD', status: 'completed', date: '2024-01-12', description: 'Netflix Subscription - Card ****5678' },
            { id: 5, type: 'deposit', amount: 2500, currency: 'DAI', status: 'completed', date: '2024-01-11', description: 'Deposit from MetaMask' }
        ];
        this.cards = [
            { id: 1, type: 'visa', number: '4532****1234', status: 'active', limit: 5000, spent: 245.67, expiry: '12/26' },
            { id: 2, type: 'mastercard', number: '5555****5678', status: 'active', limit: 3000, spent: 89.99, expiry: '08/27' },
            { id: 3, type: 'visa', number: '4111****9012', status: 'frozen', limit: 2000, spent: 0, expiry: '03/28' }
        ];
        
        this.init();
    }

    init() {
        this.setupParticles();
        this.setupAnimations();
        this.updateBalances();
        this.renderTransactions();
        this.startRealTimeUpdates();
        this.setupEventListeners();
    }

    setupParticles() {
        // P5.js particle system for background
        new p5((p) => {
            let particles = [];
            
            p.setup = () => {
                let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
                canvas.parent('particles-container');
                
                // Create particles
                for (let i = 0; i < 50; i++) {
                    particles.push({
                        x: p.random(p.width),
                        y: p.random(p.height),
                        vx: p.random(-0.5, 0.5),
                        vy: p.random(-0.5, 0.5),
                        size: p.random(2, 6),
                        opacity: p.random(0.1, 0.3)
                    });
                }
            };
            
            p.draw = () => {
                p.clear();
                
                // Update and draw particles
                particles.forEach(particle => {
                    particle.x += particle.vx;
                    particle.y += particle.vy;
                    
                    // Wrap around edges
                    if (particle.x < 0) particle.x = p.width;
                    if (particle.x > p.width) particle.x = 0;
                    if (particle.y < 0) particle.y = p.height;
                    if (particle.y > p.height) particle.y = 0;
                    
                    // Draw particle
                    p.fill(212, 175, 55, particle.opacity * 255);
                    p.noStroke();
                    p.circle(particle.x, particle.y, particle.size);
                });
                
                // Draw connections
                for (let i = 0; i < particles.length; i++) {
                    for (let j = i + 1; j < particles.length; j++) {
                        let dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                        if (dist < 100) {
                            let alpha = p.map(dist, 0, 100, 0.1, 0);
                            p.stroke(212, 175, 55, alpha * 255);
                            p.strokeWeight(1);
                            p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                        }
                    }
                }
            };
            
            p.windowResized = () => {
                p.resizeCanvas(p.windowWidth, p.windowHeight);
            };
        });
    }

    setupAnimations() {
        // Initialize Splitting.js for text animations
        if (typeof Splitting !== 'undefined') {
            Splitting();
            
            // Animate hero text
            anime({
                targets: '[data-splitting] .char',
                translateY: [100, 0],
                opacity: [0, 1],
                easing: 'easeOutExpo',
                duration: 1000,
                delay: anime.stagger(50)
            });
        }

        // Typed.js for hero subtitle
        if (typeof Typed !== 'undefined') {
            new Typed('#typed-text', {
                strings: [
                    'Bridge the gap between crypto and traditional payments',
                    'Issue virtual cards with 5% issuance fees',
                    'Spend stablecoins anywhere Visa/Mastercard is accepted',
                    'Bank-grade security with real-time monitoring'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true
            });
        }

        // Animate cards on scroll
        this.observeElements();
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.card-3d').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });
    }

    updateBalances() {
        const total = this.balances.usdt + this.balances.usdc + this.balances.dai;
        
        // Animate balance updates
        anime({
            targets: { value: 0 },
            value: total,
            duration: 2000,
            easing: 'easeOutExpo',
            update: (anim) => {
                document.getElementById('total-balance').textContent = 
                    `$${anim.animatables[0].target.value.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
            }
        });

        // Update individual balances
        Object.entries(this.balances).forEach(([currency, balance]) => {
            const element = document.getElementById(`${currency}-balance`);
            if (element) {
                anime({
                    targets: { value: 0 },
                    value: balance,
                    duration: 1500,
                    delay: 500,
                    easing: 'easeOutExpo',
                    update: (anim) => {
                        element.textContent = 
                            anim.animatables[0].target.value.toLocaleString('en-US', { maximumFractionDigits: 2 });
                    }
                });
            }
        });
    }

    renderTransactions() {
        const container = document.getElementById('transactions-list');
        if (!container) return;

        container.innerHTML = '';
        
        this.transactions.slice(0, 5).forEach((transaction, index) => {
            const transactionElement = document.createElement('div');
            transactionElement.className = 'transaction-item p-4 flex items-center justify-between';
            
            const isPositive = transaction.amount > 0;
            const amountColor = isPositive ? 'text-green-400' : 'text-red-400';
            const amountPrefix = isPositive ? '+' : '';
            
            transactionElement.innerHTML = `
                <div class="flex items-center space-x-4">
                    <div class="w-10 h-10 bg-gradient-to-r ${isPositive ? 'from-green-400 to-blue-400' : 'from-red-400 to-pink-400'} rounded-full flex items-center justify-center">
                        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            ${isPositive ? 
                                '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>' :
                                '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>'
                            }
                        </svg>
                    </div>
                    <div>
                        <div class="font-semibold text-white">${transaction.description}</div>
                        <div class="text-sm text-white/60">${transaction.date} • ${transaction.status}</div>
                    </div>
                </div>
                <div class="text-right">
                    <div class="font-semibold ${amountColor}">
                        ${amountPrefix}${Math.abs(transaction.amount).toLocaleString('en-US', { maximumFractionDigits: 2 })} ${transaction.currency}
                    </div>
                </div>
            `;
            
            container.appendChild(transactionElement);
            
            // Animate transaction appearance
            setTimeout(() => {
                transactionElement.classList.add('animate-in');
            }, index * 100);
        });
    }

    startRealTimeUpdates() {
        // Simulate real-time balance updates
        setInterval(() => {
            // Randomly update balances slightly
            const currencies = ['usdt', 'usdc', 'dai'];
            const randomCurrency = currencies[Math.floor(Math.random() * currencies.length)];
            const change = (Math.random() - 0.5) * 100; // ±$50 change
            
            this.balances[randomCurrency] = Math.max(0, this.balances[randomCurrency] + change);
            this.updateBalances();
        }, 30000); // Update every 30 seconds

        // Add new transactions periodically
        setInterval(() => {
            const newTransaction = {
                id: Date.now(),
                type: Math.random() > 0.5 ? 'card_payment' : 'deposit',
                amount: (Math.random() - 0.7) * 1000, // More negative than positive
                currency: Math.random() > 0.5 ? 'USD' : ['USDT', 'USDC', 'DAI'][Math.floor(Math.random() * 3)],
                status: 'completed',
                date: new Date().toISOString().split('T')[0],
                description: Math.random() > 0.5 ? 
                    `Purchase - Card ****${Math.floor(Math.random() * 9000) + 1000}` :
                    `Deposit from ${['Binance', 'Coinbase', 'MetaMask'][Math.floor(Math.random() * 3)]}`
            };
            
            this.transactions.unshift(newTransaction);
            this.transactions = this.transactions.slice(0, 20); // Keep only last 20
            this.renderTransactions();
        }, 45000); // Add new transaction every 45 seconds
    }

    setupEventListeners() {
        // Add hover effects to cards
        document.querySelectorAll('.card-3d').forEach(card => {
            card.addEventListener('mouseenter', () => {
                anime({
                    targets: card,
                    scale: 1.05,
                    rotateY: 5,
                    rotateX: 5,
                    duration: 300,
                    easing: 'easeOutQuad'
                });
            });
            
            card.addEventListener('mouseleave', () => {
                anime({
                    targets: card,
                    scale: 1,
                    rotateY: 0,
                    rotateX: 0,
                    duration: 300,
                    easing: 'easeOutQuad'
                });
            });
        });

        // Add click effects to buttons
        document.querySelectorAll('button').forEach(button => {
            button.addEventListener('click', (e) => {
                const ripple = document.createElement('div');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255, 255, 255, 0.6)';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s linear';
                ripple.style.left = (e.clientX - e.currentTarget.offsetLeft) + 'px';
                ripple.style.top = (e.clientY - e.currentTarget.offsetTop) + 'px';
                ripple.style.width = '20px';
                ripple.style.height = '20px';
                
                e.currentTarget.style.position = 'relative';
                e.currentTarget.style.overflow = 'hidden';
                e.currentTarget.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }

    // Utility methods
    formatCurrency(amount, currency = 'USD') {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 2
        }).format(amount);
    }

    generateCardNumber() {
        return Array.from({length: 4}, () => 
            Math.floor(Math.random() * 9000) + 1000
        ).join(' ');
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-6 z-50 p-4 rounded-lg shadow-lg ${
            type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white transform translate-x-full transition-transform duration-300`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(full)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Card Management System
class CardManager {
    constructor() {
        this.cards = [];
    }

    generateVirtualCard(type, limit) {
        const card = {
            id: Date.now(),
            type: type, // 'visa' or 'mastercard'
            number: this.generateCardNumber(),
            cvv: Math.floor(Math.random() * 900) + 100,
            expiry: this.generateExpiry(),
            limit: limit,
            spent: 0,
            status: 'active',
            created: new Date()
        };
        
        this.cards.push(card);
        return card;
    }

    generateCardNumber() {
        const prefixes = {
            visa: ['4'],
            mastercard: ['5']
        };
        
        const type = Math.random() > 0.5 ? 'visa' : 'mastercard';
        const prefix = prefixes[type][0];
        
        let number = prefix;
        for (let i = 0; i < 15; i++) {
            number += Math.floor(Math.random() * 10);
        }
        
        return number.replace(/(\d{4})(?=\d)/g, '$1 ');
    }

    generateExpiry() {
        const month = Math.floor(Math.random() * 12) + 1;
        const year = new Date().getFullYear() + Math.floor(Math.random() * 5) + 1;
        return `${month.toString().padStart(2, '0')}/${(year % 100).toString()}`;
    }

    freezeCard(cardId) {
        const card = this.cards.find(c => c.id === cardId);
        if (card) {
            card.status = 'frozen';
            return true;
        }
        return false;
    }

    unfreezeCard(cardId) {
        const card = this.cards.find(c => c.id === cardId);
        if (card) {
            card.status = 'active';
            return true;
        }
        return false;
    }

    updateSpendingLimit(cardId, newLimit) {
        const card = this.cards.find(c => c.id === cardId);
        if (card) {
            card.limit = newLimit;
            return true;
        }
        return false;
    }
}

// Transaction Processor
class TransactionProcessor {
    constructor() {
        this.pendingTransactions = new Map();
    }

    async processPayment(cardId, amount, merchant) {
        const transactionId = `tx_${Date.now()}`;
        
        // Simulate processing time
        this.pendingTransactions.set(transactionId, {
            status: 'processing',
            amount: amount,
            merchant: merchant,
            timestamp: new Date()
        });

        // Simulate blockchain confirmation
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        this.pendingTransactions.set(transactionId, {
            status: 'confirmed',
            amount: amount,
            merchant: merchant,
            timestamp: new Date(),
            blockHash: '0x' + Math.random().toString(16).substr(2, 64)
        });

        return transactionId;
    }

    getTransactionStatus(transactionId) {
        return this.pendingTransactions.get(transactionId);
    }
}

// Initialize the platform
document.addEventListener('DOMContentLoaded', () => {
    window.templePlatform = new TemplePlatform();
    window.cardManager = new CardManager();
    window.transactionProcessor = new TransactionProcessor();
    
    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Export for use in other pages
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TemplePlatform, CardManager, TransactionProcessor };
}