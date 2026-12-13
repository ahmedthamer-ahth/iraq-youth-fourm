const SUPABASE_URL = 'https://xtwmxfhvhzvkdsyrpnsh.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_IQTPfLtfBVJLhltFfi53Ew_0CMedIwx';
const FORUM_WA_NUMBER = '9647805726417';

const FORUM_LOGO_SRC = 'image/logo.png';
const ATTENDEE_LABEL = 'حضور';
const ATTENDEE_ACCENT = '#f59e0b';

const canvas = document.getElementById('badgeCanvas');
const ctx = canvas.getContext('2d');

const fullNameInput = document.getElementById('fullNameInput');
const ageInput = document.getElementById('ageInput');
const genderInput = document.getElementById('genderInput');
const phoneInput = document.getElementById('phoneInput');
const studyStageInput = document.getElementById('studyStageInput');
const governorateInput = document.getElementById('governorateInput');
const jobInput = document.getElementById('jobInput');
const previousEditionInput = document.getElementById('previousEditionInput');
const photoInput = document.getElementById('photoInput');
const photoLabelText = document.getElementById('photoLabelText');

const downloadAttendeeBadgeBtn = document.getElementById('downloadBtn');
const attendeeForm = document.getElementById('attendeeForm');
const formMessage = document.getElementById('formMessage');

const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const resetBtn = document.getElementById('resetBtn');

let userPhoto = null;
let logoImg = null;
let isAttendeeRegistered = false;

const cx = canvas.width / 2;
const cy = 452;
const radius = 142;

let offsetX = 0;
let offsetY = 0;
let zoom = 1;
let dragging = false;
let insideCircle = false;
let startX = 0;
let startY = 0;

const logoLoader = new Image();
logoLoader.onload = () => {
    logoImg = logoLoader;
    drawAttendeeBadge(true);
};
logoLoader.src = FORUM_LOGO_SRC;

function setStatusMessage(text, type = 'info') {
    if (!formMessage) return;
    if (type === 'error') formMessage.style.color = '#f87171';
    else if (type === 'success') formMessage.style.color = '#4ade80';
    else formMessage.style.color = ATTENDEE_ACCENT;
    formMessage.textContent = text;
}

function redirectToAttendeeWhatsApp(attendeeData) {
    if (!formMessage) return;
    const text = `مرحباً، أنا ${attendeeData.full_name
}، أكملت تسجيلي كـ حضور في ملتقى شباب العراق — الموسم السادس.`;
    const waUrl = `https://wa.me/${FORUM_WA_NUMBER
}?text=${encodeURIComponent(text)
}`;

    formMessage.style.color = '#4ade80';
    formMessage.textContent = '';

    const notice = document.createElement('div');
    notice.textContent = 'تم تأكيد تسجيلك كحضور بنجاح! تم فتح واتساب في تبويب جديد، ويمكنك أيضاً تحميل بطاقتك من هنا.';

    const waLink = document.createElement('a');
    waLink.href = waUrl;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.className = 'btn btn-submit-attendee';
    waLink.style.cssText = 'display:inline-block;margin-top:10px;width:auto;padding:8px 18px;';
    waLink.textContent = 'فتح واتساب في تبويب جديد';

    formMessage.append(notice, waLink);

    setTimeout(() => {
        const newTab = window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (!newTab) {
            setStatusMessage('المتصفح منع فتح التبويب تلقائياً؛ اضغط زر "فتح واتساب في تبويب جديد" بالأعلى.', 'info');
        }
    }, 900);
}

function resetPhotoTransform() {
    offsetX = 0;
    offsetY = 0;
    zoom = 1;
    drawAttendeeBadge(true);
}

function drawAttendeeBadge(includeExternalLogo = true) {
    const w = canvas.width;
    const h = canvas.height;
    const accent = ATTENDEE_ACCENT;

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#14110b');
    grad.addColorStop(0.55, '#1f190e');
    grad.addColorStop(1, '#291f0e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, w, 12);

    ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 28, w - 52, h - 54);

    ctx.textAlign = 'center';
    if (includeExternalLogo && logoImg) {
        const maxLogoW = 190;
        const maxLogoH = 350;
        const logoRatio = logoImg.width / logoImg.height;
        let logoW = maxLogoW;
        let logoH = logoW / logoRatio;

        if (logoH > maxLogoH) {
            logoH = maxLogoH;
            logoW = logoH * logoRatio;
        }

        ctx.drawImage(logoImg, (w - logoW) / 2, 34, logoW, logoH);
    } else {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w / 2, 112, 46, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = accent;
        ctx.font = '900 28px Cairo';
        ctx.fillText('IYF', w / 2, 122);
    }

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 36px Cairo';
    ctx.fillText('ملتقى شباب العراق', w / 2, 224);

    ctx.fillStyle = accent;
    ctx.font = '800 22px Cairo';
    ctx.fillText('الموسم السادس • ٢٠٢٦', w / 2, 260);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(140, 282);
    ctx.lineTo(w - 140, 282);
    ctx.stroke();

    const photoCy = 452;
    const photoR = 142;

    ctx.beginPath();
    ctx.arc(w / 2, photoCy, photoR + 8, 0, Math.PI * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.arc(w / 2, photoCy, photoR, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    if (userPhoto) {
        const ratio = userPhoto.width / userPhoto.height;
        let baseW = photoR * 2;
        let baseH = photoR * 2;
        if (ratio > 1) baseW = baseH * ratio;
        else baseH = baseW / ratio;

        const drawW = baseW * zoom;
        const drawH = baseH * zoom;
        ctx.drawImage(
            userPhoto,
            (w / 2) - drawW / 2 + offsetX,
            photoCy - drawH / 2 + offsetY,
            drawW,
            drawH
        );
    } else {
        ctx.fillStyle = '#241c10';
        ctx.fillRect((w / 2) - photoR, photoCy - photoR, photoR * 2, photoR * 2);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 22px Cairo';
        ctx.fillText('الصورة الشخصية', w / 2, photoCy + 8);
    }
    ctx.restore();

    ctx.fillStyle = 'rgba(245, 158, 11, 0.16)';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect((w / 2) - 110, 622, 220, 44, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = '800 22px Cairo';
    ctx.fillText(ATTENDEE_LABEL, w / 2, 652);

    const nameText = fullNameInput.value.trim() || 'الاسم الكامل';
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 40px Cairo';
    ctx.fillText(nameText, w / 2, 722);

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(54, 774, w - 108, 162, 18);
    ctx.fill();

    ctx.fillStyle = '#081221';
    ctx.font = '800 24px Cairo';
    ctx.fillText('بغداد — قاعة المحطة', w / 2, 826);

    ctx.strokeStyle = 'rgba(15, 23, 42, 0.12)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(110, 852);
    ctx.lineTo(w - 110, 852);
    ctx.stroke();

    ctx.save();
    ctx.direction = 'ltr';
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 20px Cairo';
    ctx.fillText('@mutatawiei.iq  •  @iraqyouthforum', w / 2, 886);
    ctx.restore();

    ctx.fillStyle = '#d97706';
    ctx.font = '800 18px Cairo';
    ctx.fillText('بطاقة مشاركة رسمية — الموسم السادس', w / 2, 920);
}

function getCanvasPoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: ((clientX - rect.left) * canvas.width) / rect.width,
        y: ((clientY - rect.top) * canvas.height) / rect.height
    };
}

function isInside(x, y) {
    return Math.hypot(x - cx, y - cy) <= radius;
}

canvas.addEventListener('mousedown', (e) => {
    if (!userPhoto) return;
    const pt = getCanvasPoint(e.clientX, e.clientY);
    if (isInside(pt.x, pt.y)) {
        dragging = true;
        insideCircle = true;
        startX = pt.x - offsetX;
        startY = pt.y - offsetY;
        canvas.style.cursor = 'grabbing';
    }
});

canvas.addEventListener('mousemove', (e) => {
    if (!userPhoto) return;
    const pt = getCanvasPoint(e.clientX, e.clientY);
    const over = isInside(pt.x, pt.y);
    if (dragging) {
        offsetX = pt.x - startX;
        offsetY = pt.y - startY;
        drawAttendeeBadge(true);
        return;
    }
    insideCircle = over;
    canvas.style.cursor = over ? 'grab' : 'default';
});

window.addEventListener('mouseup', () => {
    dragging = false;
    canvas.style.cursor = insideCircle && userPhoto ? 'grab' : 'default';
});

canvas.addEventListener('mouseleave', () => {
    dragging = false;
    insideCircle = false;
    canvas.style.cursor = 'default';
});

canvas.addEventListener('wheel', (e) => {
    if (!userPhoto || !insideCircle) return;
    e.preventDefault();
    const step = e.deltaY < 0 ? 0.08 : -0.08;
    zoom = Math.min(3, Math.max(0.5, +(zoom + step).toFixed(2)));
    drawAttendeeBadge(true);
}, { passive: false });

canvas.addEventListener('touchstart', (e) => {
    if (!userPhoto || e.touches.length !== 1) return;
    const pt = getCanvasPoint(e.touches[0].clientX, e.touches[0].clientY);
    if (isInside(pt.x, pt.y)) {
        e.preventDefault();
        dragging = true;
        insideCircle = true;
        startX = pt.x - offsetX;
        startY = pt.y - offsetY;
    }
}, { passive: false });

canvas.addEventListener('touchmove', (e) => {
    if (!dragging || !insideCircle || !userPhoto || e.touches.length !== 1) return;
    e.preventDefault();
    const pt = getCanvasPoint(e.touches[0].clientX, e.touches[0].clientY);
    offsetX = pt.x - startX;
    offsetY = pt.y - startY;
    drawAttendeeBadge(true);
}, { passive: false });

canvas.addEventListener('touchend', () => {
    dragging = false;
    insideCircle = false;
});

zoomInBtn.addEventListener('click', () => {
    if (!userPhoto) return;
    zoom = Math.min(3, +(zoom + 0.1).toFixed(2));
    drawAttendeeBadge(true);
});

zoomOutBtn.addEventListener('click', () => {
    if (!userPhoto) return;
    zoom = Math.max(0.5, +(zoom - 0.1).toFixed(2));
    drawAttendeeBadge(true);
});

resetBtn.addEventListener('click', resetPhotoTransform);

fullNameInput.addEventListener('input', () => {
    isAttendeeRegistered = false;
    drawAttendeeBadge(true);
});

phoneInput.addEventListener('input', function () {
    isAttendeeRegistered = false;
    this.value = this.value.replace(/[^0-9]/g, '').slice(0, 11);
});

photoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    isAttendeeRegistered = false;
    photoLabelText.textContent = `الصورة المختارة: ${file.name
}`;
    const reader = new FileReader();
    reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
            userPhoto = img;
            resetPhotoTransform();
        };
        img.onerror = () => {
            userPhoto = null;
            drawAttendeeBadge(true);
            setStatusMessage('تعذر معاينة الصورة في المتصفح؛ جرّب صورة بصيغة أخرى.', 'error');
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
});

function validateAttendeeForm() {
    const nameVal = fullNameInput.value.trim();
    const ageVal = Number(ageInput.value);
    const genderVal = genderInput.value;
    const phoneVal = phoneInput.value.trim();
    const stageVal = studyStageInput.value;
    const govVal = governorateInput.value;
    const jobVal = jobInput.value.trim();
    const prevVal = previousEditionInput.value;

    if (!nameVal) {
        setStatusMessage('يرجى إدخال الاسم الكامل.', 'error');
        fullNameInput.focus();
        return null;
    }
    if (nameVal.length < 3 || nameVal.length > 50) {
        setStatusMessage('الاسم يجب أن يكون بين 3 و50 حرفاً.', 'error');
        fullNameInput.focus();
        return null;
    }
    if (!ageVal || ageVal < 15 || ageVal > 99) {
        setStatusMessage('يرجى إدخال عمر صحيح.', 'error');
        ageInput.focus();
        return null;
    }
    if (!genderVal) {
        setStatusMessage('يرجى اختيار الجنس.', 'error');
        genderInput.focus();
        return null;
    }
    if (!/^07[0-9]{9}$/.test(phoneVal)) {
        setStatusMessage('يرجى إدخال رقم هاتف من 11 رقماً يبدأ بـ 07.', 'error');
        phoneInput.focus();
        return null;
    }
    if (!stageVal) {
        setStatusMessage('يرجى اختيار المرحلة الدراسية.', 'error');
        studyStageInput.focus();
        return null;
    }
    if (!govVal) {
        setStatusMessage('يرجى اختيار المحافظة.', 'error');
        governorateInput.focus();
        return null;
    }
    if (!jobVal) {
        setStatusMessage('يرجى إدخال المهنة.', 'error');
        jobInput.focus();
        return null;
    }
    if (jobVal.length < 2 || jobVal.length > 80) {
        setStatusMessage('المهنة يجب أن تكون بين 2 و80 حرفاً.', 'error');
        jobInput.focus();
        return null;
    }
    if (!prevVal) {
        setStatusMessage('يرجى تحديد هل شاركت في نسخة سابقة للملتقى.', 'error');
        previousEditionInput.focus();
        return null;
    }

    return {
        full_name: nameVal,
        age: ageVal,
        gender: genderVal,
        phone: phoneVal,
        study_stage: stageVal,
        governorate: govVal,
        job: jobVal,
        attended_previous_edition: prevVal
    };
}

function getFriendlyAttendeeErrorMessage(err) {
    const raw = String(err?.message || err || '');
    const lower = raw.toLowerCase();

    if (lower.includes('duplicate key') || lower.includes('23505') || lower.includes('already exists')) {
        return 'تم التسجيل مسبقاً بهذا الرقم.';
    }
    if (lower.includes('violates row-level security') || lower.includes('permission denied') || lower.includes('42501')) {
        return 'تعذّر إتمام التسجيل حالياً. يرجى المحاولة لاحقاً أو التواصل مع الدعم.';
    }
    if (lower.includes('violates check constraint') || lower.includes('23514')) {
        return 'أحد الحقول لا يطابق الشروط المطلوبة. يرجى مراجعة بياناتك.';
    }

    return 'تعذّر حفظ البيانات. تحقّق من اتصالك بالإنترنت وحاول مرة أخرى.';
}

function dataUrlToUint8Array(dataUrl) {
    const base64 = dataUrl.split(',')[1] || '';
    const binaryStr = atob(base64);
    const len = binaryStr.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryStr.charCodeAt(i);
    }
    return bytes;
}

function createSingleImagePdfBlob(jpegDataUrl, pixelWidth, pixelHeight) {
    const pdfW = +(pixelWidth * 0.75).toFixed(2);
    const pdfH = +(pixelHeight * 0.75).toFixed(2);
    const jpegBytes = dataUrlToUint8Array(jpegDataUrl);

    const encoder = new TextEncoder();
    const s0 = encoder.encode('%PDF-1.4\n');
    const s1 = encoder.encode('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    const s2 = encoder.encode('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
    const s3 = encoder.encode(
        `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pdfW
} ${pdfH
}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
    );
    const s4a = encoder.encode(
        `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pixelWidth
} /Height ${pixelHeight
} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length
} >>\nstream\n`
    );
    const s4b = jpegBytes;
    const s4c = encoder.encode('\nendstream\nendobj\n');

    const contentStreamStr = `q ${pdfW
} 0 0 ${pdfH
} 0 0 cm /Im0 Do Q`;
    const contentBytes = encoder.encode(contentStreamStr);
    const s5 = encoder.encode(
        `5 0 obj\n<< /Length ${contentBytes.length
} >>\nstream\n${contentStreamStr
}\nendstream\nendobj\n`
    );

    const pos1 = s0.length;
    const pos2 = pos1 + s1.length;
    const pos3 = pos2 + s2.length;
    const pos4 = pos3 + s3.length;
    const pos5 = pos4 + s4a.length + s4b.length + s4c.length;
    const xrefPos = pos5 + s5.length;

    const pad10 = (n) => String(n).padStart(10, '0');
    const xref = encoder.encode(
        `xref\n0 6\n` +
        `0000000000 65535 f \n` +
        `${pad10(pos1)
} 00000 n \n` +
        `${pad10(pos2)
} 00000 n \n` +
        `${pad10(pos3)
} 00000 n \n` +
        `${pad10(pos4)
} 00000 n \n` +
        `${pad10(pos5)
} 00000 n \n`
    );

    const trailer = encoder.encode(
        `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefPos
}\n%%EOF`
    );

    return new Blob(
        [s0, s1, s2, s3, s4a, s4b, s4c, s5, xref, trailer],
        { type: 'application/pdf' }
    );
}

function downloadAttendeeBadgePdf(statusPrefix) {
    const cleanName = (fullNameInput.value.trim() || 'attendee').replace(/\s+/g, '-');
    const pdfFileName = `IYF6-Attendee-${cleanName
}.pdf`;
    const isFileProtocol = window.location.protocol === 'file:';

    drawAttendeeBadge(!isFileProtocol);
    let jpegUrl = '';
    try {
        jpegUrl = canvas.toDataURL('image/jpeg', 0.95);
    } catch {
        drawAttendeeBadge(false);
        jpegUrl = canvas.toDataURL('image/jpeg', 0.95);
    } finally {
        drawAttendeeBadge(true);
    }

    const pdfBlob = createSingleImagePdfBlob(jpegUrl, canvas.width, canvas.height);
    const pdfUrl = URL.createObjectURL(pdfBlob);

    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = pdfFileName;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setStatusMessage(statusPrefix, 'success');
    setTimeout(() => URL.revokeObjectURL(pdfUrl), 60000);
}

attendeeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const attendeeData = validateAttendeeForm();
    if (!attendeeData) return;

    const submitBtn = attendeeForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    setStatusMessage('جاري إرسال بيانات الحضور وحفظها...', 'info');

    try {
        const response = await fetch(`${SUPABASE_URL
}/rest/v1/attendees`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apikey': SUPABASE_ANON_KEY,
                'Authorization': `Bearer ${SUPABASE_ANON_KEY
}`,
                'Prefer': 'return=minimal'
            },
            body: JSON.stringify(attendeeData)
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(errText || `HTTP ${response.status
}`);
        }

        isAttendeeRegistered = true;
        redirectToAttendeeWhatsApp(attendeeData);
    } catch (err) {
        console.error('attendee insert failed');
        setStatusMessage(getFriendlyAttendeeErrorMessage(err), 'error');
    } finally {
        if (submitBtn) submitBtn.disabled = false;
    }
});

downloadAttendeeBadgeBtn.addEventListener('click', () => {
    const attendeeData = validateAttendeeForm();
    if (!attendeeData) return;

    const statusPrefix = isAttendeeRegistered
        ? 'تم تحميل بطاقة الحضور بنجاح.'
        : 'تم التحقق من البيانات وتحميل بطاقة الحضور اضغط "تأكيد التسجيل" لحفظ بياناتك.';

    downloadAttendeeBadgePdf(statusPrefix);
});

document.fonts.ready.then(() => drawAttendeeBadge(true));
