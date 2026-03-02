// Interactive Lead ROI Estimator
function calculateROI() {
    const leadCount = document.getElementById('leadCount').value;
    const convRate = document.getElementById('convRate').value;

    if (leadCount && convRate) {
        const potentialDeals = Math.round(leadCount * (convRate / 100));
        document.getElementById('dealCount').innerText = potentialDeals;

        // Brief animation effect
        const resultBox = document.getElementById('roiResult');
        resultBox.style.transform = 'scale(1.1)';
        setTimeout(() => resultBox.style.transform = 'scale(1)', 200);
    }
}

// Interactive Content Strategy Tool
const sampleText = document.getElementById('sampleText');
const wordCountDisplay = document.getElementById('wordCount');
const readTimeDisplay = document.getElementById('readTime');

if (sampleText) {
    sampleText.addEventListener('input', () => {
        const text = sampleText.value.trim();
        const words = text ? text.split(/\s+/).length : 0;

        wordCountDisplay.innerText = words;

        // Average reading speed: 200 wpm
        const readTime = Math.ceil(words / 200);
        readTimeDisplay.innerText = words > 0 ? readTime : 0;
    });
}

// Smooth Scrolling for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Account for fixed nav
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Reveal Effect
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Lead Type Data
const leadData = {
    "1": {
        title: "Pre-Probate Leads",
        desc: "Property owners who are likely to go through probate soon. These sellers often prefer a quick, hassle-free sale to avoid long legal processes. Early targeting gives you less competition and higher profit margins."
    },
    "2": {
        title: "Cash Buyers",
        desc: "Active investors who recently purchased properties with cash. Perfect for building a strong buyers list and closing deals faster without financing delays."
    },
    "3": {
        title: "Motivated Sellers",
        desc: "Homeowners showing clear signs they need to sell fast (financial stress, relocation, personal reasons). These leads convert quickly and are ideal for wholesalers and flippers."
    },
    "4": {
        title: "Vacant Land & Vacant Homes",
        desc: "Properties sitting empty = carrying costs for owners. Owners of vacant properties are highly responsive to cash offers to avoid taxes, maintenance, and vandalism risks."
    },
    "5": {
        title: "Distressed Properties",
        desc: "Homes in poor condition or financial distress. Great opportunities for below-market deals with strong equity potential."
    },
    "6": {
        title: "Fix & Flip Homes",
        desc: "Properties ideal for renovation and resale. Perfect for investors looking for value-add opportunities with solid ROI potential."
    },
    "7": {
        title: "Absentee Owners",
        desc: "Owners who don’t live in the property (often landlords). Many are open to selling, especially if they’re managing from another state."
    },
    "8": {
        title: "Tax Delinquent",
        desc: "Owners behind on property taxes. These sellers often need quick cash before facing tax foreclosure."
    },
    "9": {
        title: "Liens",
        desc: "Properties with recorded liens (contractor, HOA, utility, etc.). Owners may be motivated to sell to resolve financial pressure."
    },
    "10": {
        title: "Bankruptcy Leads",
        desc: "Homeowners who filed bankruptcy. Many want to liquidate assets to stabilize finances — strong opportunity for discounted deals."
    },
    "11": {
        title: "Free & Clear",
        desc: "Properties with no mortgage. High equity = flexible negotiation power and higher closing success rate."
    },
    "12": {
        title: "Divorce Leads",
        desc: "Couples going through divorce often prefer fast asset division. These leads are time-sensitive and motivated."
    },
    "13": {
        title: "Flippers",
        desc: "Active property renovators who constantly buy deals. Perfect for assigning wholesale contracts quickly."
    },
    "14": {
        title: "Failed Listings",
        desc: "Properties that were listed but didn’t sell. Owners are often frustrated and open to alternative offers."
    },
    "15": {
        title: "Senior Owners",
        desc: "Long-term homeowners (usually 60+). Many are downsizing, relocating, or transferring assets."
    },
    "16": {
        title: "Tired Landlords",
        desc: "Landlords dealing with bad tenants, repairs, or low ROI. Highly motivated to exit rental headaches."
    },
    "17": {
        title: "Expired Listings",
        desc: "Homes whose MLS listing expired. Sellers still want to sell but need a new solution — great opportunity for creative deals."
    }
};

const commonWhatYouGet = [
    "Full Property Address",
    "Owner Full Name",
    "Mailing Address",
    "Phone Numbers (Skip Traced)",
    "Emails (If Available)",
    "Property Details (Beds, Baths, Sqft)",
    "Equity Information",
    "Last Sale Date & Amount"
];

// Modal Logic
const modal = document.getElementById("leadModal");
const modalBody = document.getElementById("modalBody");
const closeBtn = document.querySelector(".close-modal");

document.querySelectorAll(".tag").forEach(tag => {
    tag.addEventListener("click", () => {
        const id = tag.getAttribute("data-lead");
        const data = leadData[id];

        if (data && modal) {
            modalBody.innerHTML = `
                <div class="lead-detail-header">
                    <h2>${data.title}</h2>
                </div>
                <p class="lead-description">${data.desc}</p>
                <div class="check-list-title">
                    <i data-lucide="check-circle-2"></i> What You Get With Every List:
                </div>
                <ul class="checklist">
                    ${commonWhatYouGet.map(item => `<li><i data-lucide="check"></i> ${item}</li>`).join('')}
                </ul>
            `;
            modal.style.display = "block";
            // Refresh lucide icons in the newly injected HTML
            if (lucide) lucide.createIcons();
        }
    });
});

if (closeBtn) {
    closeBtn.onclick = () => modal.style.display = "none";
}

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

document.querySelectorAll('.service-card, .interactive-tool').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});
