// ===== Configuration =====
let OPENROUTER_API_KEY = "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";
let AI_MODEL = "nvidia/nemotron-nano-12b-v2-vl";

// ===== Subject Data =====
const subjectsData = [
    { code: '301', name: 'ENGLISH CORE', th: '038', pr: 'XXX', total: '038', words: 'THIRTY EIGHT', grade: 'D2', gp: '' },
    { code: '302', name: 'HINDI ELECTIVE', th: '058', pr: 'XXX', total: '058', words: 'FIFTY EIGHT', grade: 'B2', gp: '' },
    { code: '027', name: 'HISTORY', th: '050', pr: '017', total: '067', words: 'SIXTY SEVEN', grade: 'B1', gp: '' },
    { code: '028', name: 'POLITICAL SCIENCE', th: '050', pr: 'XXX', total: '050', words: 'FIFTY', grade: 'C2', gp: '' },
    { code: '064', name: 'HOME SCIENCE', th: '033', pr: '024', total: '057', words: 'FIFTY SEVEN', grade: 'D1', gp: '' },
    { code: '048', name: 'PHYSICAL EDUCATION', th: '034', pr: '029', total: '063', words: 'SIXTY THREE', grade: 'C2', gp: '' },
    { code: '500', name: 'WORK EXPERIENCE', th: '', pr: '', total: '', words: '', grade: 'B2', gp: '' },
    { code: '502', name: 'PHY & HEALTH EDUCA', th: '', pr: '', total: '', words: '', grade: 'B1', gp: '' },
    { code: '503', name: 'GENERAL STUDIES', th: '', pr: '', total: '', words: '', grade: 'A1', gp: '' },
];

// Number to words mapping
const ones = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE',
    'TEN', 'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN', 'SIXTEEN', 'SEVENTEEN', 'EIGHTEEN', 'NINETEEN'];
const tens = ['', '', 'TWENTY', 'THIRTY', 'FORTY', 'FIFTY', 'SIXTY', 'SEVENTY', 'EIGHTY', 'NINETY'];

function numberToWords(num) {
    if (num === 0) return 'ZERO';
    if (num < 0 || num > 999) return '';

    let words = '';

    if (num >= 100) {
        words += ones[Math.floor(num / 100)] + ' HUNDRED';
        num %= 100;
        if (num > 0) words += ' ';
    }

    if (num >= 20) {
        words += tens[Math.floor(num / 10)];
        num %= 10;
        if (num > 0) words += ' ';
    }

    if (num > 0) {
        words += ones[num];
    }

    return words.trim();
}

// ===== Render Marks Table =====
function renderMarksTable() {
    const tbody = document.getElementById('marksBody');
    tbody.innerHTML = '';

    subjectsData.forEach((sub, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${sub.code}</td>
            <td>${sub.name}</td>
            <td>${sub.th}</td>
            <td>${sub.pr}</td>
            <td>${sub.total}</td>
            <td>${sub.words}</td>
            <td>${sub.grade}</td>
            <td>${sub.gp}</td>
        `;
        tbody.appendChild(tr);
    });
}

// ===== Render Subject Edit Cards =====
function renderSubjectEdits() {
    const container = document.getElementById('subjectEditContainer');
    container.innerHTML = '';

    subjectsData.forEach((sub, idx) => {
        const card = document.createElement('div');
        card.className = 'subject-edit-card';
        card.innerHTML = `
            <div class="subject-title">
                <span class="code-badge">${sub.code}</span>
                ${sub.name}
            </div>
            <div class="subject-edit-row">
                <div class="edit-field">
                    <label>Code</label>
                    <input type="text" value="${sub.code}" oninput="updateSubject(${idx}, 'code', this.value)">
                </div>
                <div class="edit-field">
                    <label>Subject</label>
                    <input type="text" value="${sub.name}" oninput="updateSubject(${idx}, 'name', this.value)">
                </div>
                <div class="edit-field">
                    <label>Grade</label>
                    <input type="text" value="${sub.grade}" oninput="updateSubject(${idx}, 'grade', this.value)">
                </div>
            </div>
            <div class="subject-edit-row">
                <div class="edit-field">
                    <label>Theory (TH)</label>
                    <input type="text" value="${sub.th}" oninput="updateSubject(${idx}, 'th', this.value)">
                </div>
                <div class="edit-field">
                    <label>PR/IA</label>
                    <input type="text" value="${sub.pr}" oninput="updateSubject(${idx}, 'pr', this.value)">
                </div>
                <div class="edit-field">
                    <label>Total</label>
                    <input type="text" value="${sub.total}" oninput="updateSubject(${idx}, 'total', this.value)">
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// ===== Update Subject Data =====
function updateSubject(index, field, value) {
    subjectsData[index][field] = value.toUpperCase();

    // Auto-calculate total if th and pr are valid numbers
    if (field === 'th' || field === 'pr') {
        const th = parseInt(subjectsData[index].th);
        const pr = parseInt(subjectsData[index].pr);

        if (!isNaN(th) && !isNaN(pr)) {
            const total = th + pr;
            subjectsData[index].total = total.toString().padStart(3, '0');
            subjectsData[index].words = numberToWords(total);
        } else if (!isNaN(th) && (subjectsData[index].pr === 'XXX' || subjectsData[index].pr === '')) {
            subjectsData[index].total = th.toString().padStart(3, '0');
            subjectsData[index].words = numberToWords(th);
        }
    }

    renderMarksTable();
}

// ===== Update Simple Field =====
function updateField(fieldId, value) {
    const element = document.getElementById(fieldId);
    if (element) {
        element.textContent = value;
        element.classList.add('field-highlight');
        setTimeout(() => element.classList.remove('field-highlight'), 1000);
    }
}

// ===== Toggle Edit Panel =====
function toggleEditPanel() {
    const panel = document.getElementById('editPanel');
    const overlay = document.getElementById('overlay');
    const isOpen = panel.classList.contains('open');

    if (isOpen) {
        panel.classList.remove('open');
        overlay.classList.remove('active');
    } else {
        panel.classList.add('open');
        overlay.classList.add('active');
    }
}

// ===== Download PDF =====
async function downloadPDF() {
    const btn = document.getElementById('downloadBtn');
    btn.disabled = true;

    // Show loading overlay
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = `
        <div class="loading-spinner"></div>
        <div class="loading-text">Generating PDF...</div>
    `;
    document.body.appendChild(loadingOverlay);

    try {
        const marksheet = document.getElementById('marksheetContainer');

        const canvas = await html2canvas(marksheet, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#fdf5eb',
            logging: false,
        });

        const { jsPDF } = window.jspdf;
        const imgData = canvas.toDataURL('image/png');

        const imgWidth = canvas.width;
        const imgHeight = canvas.height;

        // A4 dimensions in mm
        const pdfWidth = 210;
        const pdfHeight = (imgHeight * pdfWidth) / imgWidth;

        const pdf = new jsPDF({
            orientation: pdfHeight > 297 ? 'portrait' : 'portrait',
            unit: 'mm',
            format: [pdfWidth, pdfHeight]
        });

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

        // Use student name for filename
        const studentName = document.getElementById('studentName').textContent || 'Marksheet';
        const rollNo = document.getElementById('rollNo').textContent || '';
        pdf.save(`${studentName}_${rollNo}_Marksheet.pdf`);

        showToast('📄 PDF downloaded successfully!');
    } catch (error) {
        console.error('PDF generation error:', error);
        showToast('❌ Error generating PDF. Please try again.');
    } finally {
        btn.disabled = false;
        loadingOverlay.remove();
    }
}


// ===== Theme Management =====
const themes = {
    default: {
        bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        primary: '#667eea',
        gradient: 'linear-gradient(135deg, #667eea, #764ba2)'
    },
    emerald: {
        bg: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
        primary: '#11998e',
        gradient: 'linear-gradient(135deg, #11998e, #38ef7d)'
    },
    sunset: {
        bg: 'linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)',
        primary: '#ee0979',
        gradient: 'linear-gradient(135deg, #ee0979, #ff6a00)'
    },
    ocean: {
        bg: 'linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)',
        primary: '#00c6ff',
        gradient: 'linear-gradient(135deg, #00c6ff, #0072ff)'
    },
    royal: {
        bg: 'linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)',
        primary: '#8e2de2',
        gradient: 'linear-gradient(135deg, #8e2de2, #4a00e0)'
    },
    fire: {
        bg: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)',
        primary: '#f12711',
        gradient: 'linear-gradient(135deg, #f12711, #f5af19)'
    },
    dark: {
        bg: '#232526',
        primary: '#232526',
        gradient: 'linear-gradient(135deg, #232526, #414345)'
    },
    light: {
        bg: '#f5f7fa',
        primary: '#667eea',
        gradient: 'linear-gradient(135deg, #667eea, #764ba2)'
    }
};

let currentTheme = 'default';

function setTheme(themeName) {
    const theme = themes[themeName];
    if (!theme) return;

    currentTheme = themeName;
    applyTheme(theme);

    // Update UI
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick')?.includes(`'${themeName}'`)) {
            btn.classList.add('active');
        }
    });

    showToast(`🎨 Theme changed to ${themeName}!`);
}

function setCustomColor(color) {
    currentTheme = 'custom';
    const theme = {
        bg: color,
        primary: color,
        gradient: color // Plain color for gradient too
    };
    applyTheme(theme);

    // Remove active from all preset buttons
    document.querySelectorAll('.theme-btn').forEach(btn => btn.classList.remove('active'));
}

function applyTheme(theme) {
    const root = document.documentElement;
    root.style.setProperty('--page-bg', theme.bg);
    root.style.setProperty('--primary-color', theme.primary);
    root.style.setProperty('--primary-gradient', theme.gradient);
}


// ===== Save Changes (with toast notification) =====
function saveChanges() {
    // Save to localStorage
    const data = {
        serialNo: document.getElementById('serialNo').textContent,
        caseNo: document.getElementById('caseNo').textContent,
        caseNo2: document.getElementById('caseNo2').textContent,
        studentName: document.getElementById('studentName').textContent,
        motherName: document.getElementById('motherName').textContent,
        fatherName: document.getElementById('fatherName').textContent,
        dob: document.getElementById('dob').textContent,
        rollNo: document.getElementById('rollNo').textContent,
        school: document.getElementById('school').textContent,
        schoolStep: document.getElementById('schoolStep').textContent,
        result: document.getElementById('result').textContent,
        place: document.getElementById('place').textContent,
        date: document.getElementById('date').textContent,
        theme: currentTheme,
        customColor: currentTheme === 'custom' ? document.getElementById('customColor').value : null,
        signature: document.getElementById('principalSignatureImg').src,
        apiKey: OPENROUTER_API_KEY,
        aiModel: AI_MODEL,
        subjects: subjectsData
    };

    localStorage.setItem('marksheetData', JSON.stringify(data));

    // Show toast
    showToast('✅ Changes saved successfully!');

    // Close panel
    toggleEditPanel();
}

// ===== Show Toast =====
function showToast(message) {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ===== Load Saved Data =====
function loadSavedData() {
    const saved = localStorage.getItem('marksheetData');
    if (saved) {
        const data = JSON.parse(saved);

        // Update text fields
        const fields = ['serialNo', 'caseNo', 'caseNo2', 'studentName', 'motherName', 'fatherName', 'dob', 'rollNo', 'school', 'schoolStep', 'result', 'place', 'date'];
        fields.forEach(field => {
            const el = document.getElementById(field);
            if (el && data[field]) {
                el.textContent = data[field];
            }
        });

        // Update edit panel inputs
        if (data.serialNo) document.getElementById('editSerialNo').value = data.serialNo;
        if (data.caseNo) document.getElementById('editCaseNo').value = data.caseNo;
        if (data.caseNo2) document.getElementById('editCaseNo2').value = data.caseNo2;
        if (data.studentName) document.getElementById('editName').value = data.studentName;
        if (data.motherName) document.getElementById('editMotherName').value = data.motherName;
        if (data.fatherName) document.getElementById('editFatherName').value = data.fatherName;
        if (data.dob) document.getElementById('editDOB').value = data.dob;
        if (data.rollNo) document.getElementById('editRollNo').value = data.rollNo;
        if (data.school) document.getElementById('editSchool').value = data.school;
        if (data.schoolStep) document.getElementById('editSchoolStep').value = data.schoolStep;
        if (data.result) document.getElementById('editResult').value = data.result;
        if (data.place) document.getElementById('editPlace').value = data.place;
        if (data.date) document.getElementById('editDate').value = data.date;

        // Update subjects
        if (data.subjects) {
            data.subjects.forEach((sub, idx) => {
                if (subjectsData[idx]) {
                    Object.assign(subjectsData[idx], sub);
                }
            });
        }

        // Restore theme
        if (data.theme) {
            if (data.theme === 'custom' && data.customColor) {
                document.getElementById('customColor').value = data.customColor;
                setCustomColor(data.customColor);
            } else {
                setTheme(data.theme);
            }
        }

        // Restore API Settings
        if (data.apiKey) {
            OPENROUTER_API_KEY = data.apiKey;
            document.getElementById('editApiKey').value = data.apiKey;
        } else {
            document.getElementById('editApiKey').value = OPENROUTER_API_KEY;
        }

        if (data.aiModel) {
            AI_MODEL = data.aiModel;
            document.getElementById('editAiModel').value = data.aiModel;
        } else {
            document.getElementById('editAiModel').value = AI_MODEL;
        }

        // Restore signature
        if (data.signature) {
            const img = document.getElementById('principalSignatureImg');
            img.src = data.signature;
            updateSignaturePreview(data.signature);
        }
    } else {
        // Set default signature if no saved data
        resetSignature();
    }
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    loadSavedData();
    renderMarksTable();
    renderSubjectEdits();
});

// ===== AI Generation =====
async function generateWithAI() {
    const prompt = document.getElementById('aiPrompt').value;
    if (!prompt) {
        showToast('⚠️ Please enter a description first.');
        return;
    }

    const btn = document.getElementById('aiGenerateBtn');
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="loading-spinner" style="width:16px; height:16px; border-width:2px;"></span> Generating...`;

    const systemPrompt = `You are a marksheet data generator. 
    IMPORTANT: You MUST return ONLY the JSON object. Do not include any introductory text, thought process, or explanation.
    
    The JSON structure MUST be:
    {
      "serialNo": "string",
      "caseNo": "string",
      "caseNo2": "string",
      "studentName": "string",
      "motherName": "string",
      "fatherName": "string",
      "dob": "string",
      "rollNo": "string",
      "school": "string",
      "schoolStep": "string",
      "result": "PASS/FAIL",
      "date": "DD/MM/YYYY",
      "place": "string",
      "subjects": [
        { "code": "string", "name": "string", "th": "string", "pr": "string", "total": "string", "grade": "string", "gp": "string" }
      ]
    }
    Target Class: ${document.getElementById('marksheetType').value}. Use Indian names and schools. Ensure th + pr = total.`;

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "model": AI_MODEL,
                "messages": [
                    { "role": "system", "content": systemPrompt },
                    { "role": "user", "content": prompt }
                ]
                // Removed response_format to ensure compatibility with all models
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`Status: ${response.status}`, errorText);
            throw new Error(`API Error ${response.status}: ${errorText}`);
        }

        const result = await response.json();

        if (!result.choices || !result.choices[0]) {
            console.error('Unexpected API Result:', result);
            throw new Error('No choices returned from AI');
        }

        let content = result.choices[0].message.content;

        // Robust JSON extraction
        let jsonData;
        try {
            // Remove markdown code blocks if present
            let cleanedContent = content.trim();
            if (cleanedContent.startsWith("```")) {
                cleanedContent = cleanedContent.replace(/^```(?:json)?\n?|```$/g, "").trim();
            }

            // Find the first { and the corresponding last }
            const firstBrace = cleanedContent.indexOf("{");
            const lastBrace = cleanedContent.lastIndexOf("}");

            if (firstBrace === -1 || lastBrace === -1 || lastBrace < firstBrace) {
                throw new Error("No JSON object found in response");
            }

            const jsonText = cleanedContent.substring(firstBrace, lastBrace + 1);
            jsonData = JSON.parse(jsonText);
        } catch (e) {
            console.error('Failed to parse content as JSON. Content:', content);
            console.error('Parse error details:', e);
            throw new Error('AI response did not contain a valid JSON object. Please try again.');
        }

        const data = jsonData;

        // Apply generated data
        if (data.studentName) updateField('studentName', data.studentName);
        if (data.motherName) updateField('motherName', data.motherName);
        if (data.fatherName) updateField('fatherName', data.fatherName);
        if (data.rollNo) updateField('rollNo', data.rollNo);
        if (data.school) updateField('school', data.school);
        if (data.schoolStep || data.school_step) updateField('schoolStep', data.schoolStep || data.school_step);
        if (data.serialNo) updateField('serialNo', data.serialNo);
        if (data.caseNo) updateField('caseNo', data.caseNo);
        if (data.caseNo2) updateField('caseNo2', data.caseNo2);
        if (data.dob) updateField('dob', data.dob);
        if (data.result) updateField('result', data.result);
        if (data.date) updateField('date', data.date);
        if (data.place) updateField('place', data.place);

        if (data.subjects && Array.isArray(data.subjects)) {
            subjectsData.length = 0;
            data.subjects.forEach(sub => {
                const totalVal = parseInt(sub.total) || 0;
                subjectsData.push({
                    code: sub.code || '000',
                    name: sub.name || 'SUBJECT',
                    th: sub.th || '000',
                    pr: sub.pr || 'XXX',
                    total: sub.total || '000',
                    words: numberToWords(totalVal),
                    grade: sub.grade || 'A1',
                    gp: sub.gp || ''
                });
            });
            renderMarksTable();
            renderSubjectEdits();
        }

        // Update edit panel inputs to match
        if (data.serialNo) document.getElementById('editSerialNo').value = data.serialNo;
        if (data.caseNo) document.getElementById('editCaseNo').value = data.caseNo;
        if (data.caseNo2) document.getElementById('editCaseNo2').value = data.caseNo2;
        if (data.studentName) document.getElementById('editName').value = data.studentName;
        if (data.motherName) document.getElementById('editMotherName').value = data.motherName;
        if (data.fatherName) document.getElementById('editFatherName').value = data.fatherName;
        if (data.dob) document.getElementById('editDOB').value = data.dob;
        if (data.rollNo) document.getElementById('editRollNo').value = data.rollNo;
        if (data.school) document.getElementById('editSchool').value = data.school;
        if (data.schoolStep || data.school_step) document.getElementById('editSchoolStep').value = data.schoolStep || data.school_step;
        if (data.result) document.getElementById('editResult').value = data.result;
        if (data.place) document.getElementById('editPlace').value = data.place;
        if (data.date) document.getElementById('editDate').value = data.date;

        showToast('✨ Marksheet generated successfully!');
    } catch (error) {
        console.error('AI Error:', error);
        showToast('❌ Failed to generate data. Check console.');
    } finally {
        btn.disabled = false;
        btn.innerHTML = originalText;
    }
}

// ===== Style & Type Management =====
function updateMarksheetType(val) {
    const examTitle = document.querySelector('.exam-title strong');
    const boardSubEnglish = document.querySelector('.board-sub-english');

    if (val === '10') {
        examTitle.textContent = 'SECONDARY SCHOOL EXAMINATION 2018';
        boardSubEnglish.textContent = 'STATEMENT OF SUBJECT WISE PERFORMANCE / MARKS STATEMENT';
    } else {
        examTitle.textContent = 'DELHI SENIOR SECONDARY SCH EXAMINATION 2018';
        boardSubEnglish.textContent = 'STATEMENT OF SUBJECT WISE PERFORMANCE / MARKS STATEMENT';
    }
    showToast(`📄 Class ${val} style applied!`);
}

function updateMarksheetStyle(style) {
    const container = document.getElementById('marksheetContainer');
    const marksheet = container.querySelector('.marksheet');

    // Remove old styles
    marksheet.classList.remove('style-official', 'style-modern', 'style-premium', 'style-minimal');

    // Add new style
    if (style !== 'official') {
        marksheet.classList.add('style-' + style);
    }

    showToast(`🎨 ${style.charAt(0).toUpperCase() + style.slice(1)} design applied!`);
}

// ===== Himanshu AI Chat Logic =====
function openHimanshuChat() {
    const chatWindow = document.getElementById('himanshuChatWindow');
    if (chatWindow && !chatWindow.classList.contains('open')) {
        chatWindow.classList.add('open');
    }
}

function toggleHimanshuChat() {
    const chatWindow = document.getElementById('himanshuChatWindow');
    if (chatWindow) {
        chatWindow.classList.toggle('open');
    }
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessageToHimanshu();
    }
}

async function sendMessageToHimanshu() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;

    // Clear input
    input.value = '';

    // Add user message to UI
    appendChatMessage('user', message);

    // Show typing indicator
    const typingId = 'typing-' + Date.now();
    appendChatMessage('ai', '<span class="loading-dots">Himanshu is thinking...</span>', typingId);

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "model": AI_MODEL,
                "messages": [
                    {
                        "role": "system",
                        "content": `Your name is Himanshu. You are an expert AI guide for this Marksheet Builder website. 
                        
                        CRITICAL: Keep your answers very SHORT, CONCISE, and DIRECT. Avoid long explanations. Use bullet points for steps.
                        
                        GUIDE INFO:
                        1. **AI Generator**: 'Edit Details' -> Describe student -> 'Generate'.
                        2. **Manual Edit**: Use 'Edit Details' panel for names/school/marks.
                        3. **Themes**: Change 'Marksheet Style' or 'Page Appearance' in the panel.
                        4. **Signature**: Upload or reset in the Edit Panel.
                        5. **Saving**: Click 'Save All Changes'.
                        6. **Export**: Use 'Download PDF' or 'Print' at top right.
                        
                        Answer briefly based ONLY on these features.`
                    },
                    { "role": "user", "content": message }
                ]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error(`OpenRouter Chat Error:`, data);
            throw new Error(`API returned ${response.status}`);
        }

        if (data.choices && data.choices[0] && data.choices[0].message) {
            const aiResponse = data.choices[0].message.content;
            // Replace typing indicator with actual response
            const typingEl = document.getElementById(typingId);
            if (typingEl) {
                typingEl.innerHTML = aiResponse.replace(/\n/g, '<br>');
            }
        } else {
            console.error("Unexpected OpenRouter Response:", data);
            throw new Error("Invalid response structure from AI");
        }
    } catch (error) {
        console.error("Chat Error:", error);
        const typingEl = document.getElementById(typingId);
        if (typingEl) {
            if (error.message.includes('401')) {
                typingEl.innerHTML = "<strong>Error:</strong> Your OpenRouter API Key is invalid or expired. Please check line 2 in <code>script.js</code>.";
            } else {
                typingEl.innerHTML = "Sorry, I'm having trouble connecting. Please check your internet or API key.";
            }
        }
    }

    // Scroll to bottom
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

function appendChatMessage(role, text, id = null) {
    const container = document.getElementById('chatMessages');
    if (!container) return;

    const msgDiv = document.createElement('div');
    msgDiv.className = role === 'user' ? 'user-msg' : 'ai-msg';
    if (id) msgDiv.id = id;
    msgDiv.innerHTML = text;
    container.appendChild(msgDiv);
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
}

// ===== Signature Management =====
function handleSignatureUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const signatureData = e.target.result;
            const img = document.getElementById('principalSignatureImg');
            img.src = signatureData;
            updateSignaturePreview(signatureData);
            showToast('🖋️ Signature uploaded!');
        };
        reader.readAsDataURL(file);
    }
}

function updateSignaturePreview(src) {
    const preview = document.getElementById('signaturePreview');
    if (preview) {
        preview.innerHTML = `<img src="${src}" alt="Signature Preview">`;
    }
}

function resetSignature() {
    const defaultSign = 'principal_signature.png';
    const img = document.getElementById('principalSignatureImg');
    if (img) img.src = defaultSign;
    updateSignaturePreview(defaultSign);
    document.getElementById('principalSignatureUpload').value = '';
}

// ===== API Configuration =====
function updateApiKey(val) {
    OPENROUTER_API_KEY = val;
}

function updateAiModel(val) {
    AI_MODEL = val;
}
