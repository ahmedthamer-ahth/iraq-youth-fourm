document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const container = form
    ? form.parentElement
    : document.querySelector("main") || document.body;

  if (!container) return;

  // نحاول التقاط رابط صفحة الحضور من شريط التنقل إن وجد، وإلا نستخدم attendee.html
  const attendeeNavLink = document.querySelector('a[href*="attendee"]');
  const attendeeHref = attendeeNavLink
    ? attendeeNavLink.getAttribute("href")
    : "attendee.html";

  container.innerHTML = `
    <section
      aria-label="إغلاق تسجيل المتطوعين"
      style="
        max-width: 680px;
        margin: 48px auto;
        padding: 40px 32px;
        background: linear-gradient(180deg, rgba(15, 34, 61, 0.94) 0%, rgba(9, 22, 41, 0.98) 100%);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 24px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        color: #f8fafc;
        text-align: center;
        direction: rtl;
        font-family: inherit;
        backdrop-filter: blur(12px);
      "
    >
      <div
        style="
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          margin-bottom: 22px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.2px;
          color: #7dd3fc;
          background: rgba(14, 165, 233, 0.12);
          border: 1px solid rgba(125, 211, 252, 0.28);
          border-radius: 999px;
          font-family: inherit;
        "
      >
        <span>تسجيل التطوع مغلق حالياً</span>
      </div>

      <h1
        style="
          font-size: clamp(21px, 2.6vw, 28px);
          line-height: 1.75;
          font-weight: 700;
          color: #ffffff;
          margin: 0 auto 30px auto;
          max-width: 560px;
          font-family: inherit;
        "
      >
        تم اغلاق التسجيل كمتطوع ' شكرا جزيلا لك نلتقي في موسم جديد لعام جديد ' لكن لازال بأمكانكم التسجيل كحضور ... أهلا وسهلا
      </h1>

      <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
        <a
          href="${attendeeHref}"
          style="
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 13px 28px;
            background: linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%);
            color: #ffffff;
            font-size: 16px;
            font-weight: 700;
            border-radius: 14px;
            text-decoration: none;
            font-family: inherit;
            box-shadow: 0 10px 24px rgba(14, 165, 233, 0.28);
            border: 1px solid rgba(186, 230, 253, 0.3);
            transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
          "
          onmouseover="this.style.transform='translateY(-2px)'; this.style.filter='brightness(1.06)';"
          onmouseout="this.style.transform='translateY(0)'; this.style.filter='brightness(1)';"
        >
          <span>التسجيل كحضور الآن</span>
          <span aria-hidden="true">←</span>
        </a>
      </div>
    </section>
  `;
});

function handleVolunteerSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  return false;
}

const SUPABASE_URL = 'https://xtwmxfhvhzvkdsyrpnsh.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_IQTPfLtfBVJLhltFfi53Ew_0CMedIwx';
const VOLUNTEER_BUCKET = 'volunteer-photos';
const FORUM_WA_NUMBER = '9647805726417';

const FORUM_LOGO_SRC = 'image/logo.png';
const VOLUNTEER_ACCENT = '#38bdf8';

const VOLUNTEER_ROLES_DATA = {

    'مساعد الرئيس': {
        description: 'مساعدة الرئيس التنفيذي في مهام الخاصة به بناءا على تكليف الرئيس لأعضاءه لقيام بمهمة معينة و يعتبر قسم جهة مساعدة الرئيس التنفيذي حصراً.',
    },

    'الإعلام': {
        description: 'توثيق الجلسات والكلمات والمتحدثين والحضور بعدسة واضحة ولقطات متقنة.'
    },

    'ميديا': {
        description: 'فريق الإعلام والتغطية المرئية والتصميم لصناعة محتوى الملتقى أثناء الفعاليات وبعدها.',
        options: [
            {
                value: 'غرافيك ديزاين',
                label: 'غرافيك ديزاين',
                note: 'تصميم البوسترات والبطاقات التعريفية والهويات البصرية والمواد الرقمية للملتقى.'
            },
            {
                value: 'مونتاج فيديو',
                label: 'مونتاج فيديو',
                note: 'تقطيع ومونتاج وتلوين وإخراج المقاطع المصورة والريلز والتقارير المرئية.'
            }
        ]
    },

    'ترجمة وتدوين': {
        description: 'توثيق الكلمات والنقاشات بدقة وصياغة محتوى تحريري وترجمة اللغات الأخرى.',
        options: [
            {
                value: 'كتابة وتدوين / Copywriting',
                label: 'الكتابة والتدوين وصياغة المحتوى (Copywriting)',
                note: 'كتابة وتدوين ما يُقال أثناء الحدث واختيار العبارات الدقيقة والصياغة التحريرية الاحترافية.'
            },
            {
                value: 'ترجمة ولغات أخرى',
                label: 'الترجمة واللغات الأخرى',
                note: 'الترجمة الفورية أو التحريرية والتواصل بلغات أخرى لخدمة الضيوف والمحتوى المتعدد اللغات.'
            }
        ]
    },

    'لوجستي': {
        description: 'يتولى متطوع اللوجستيات تجهيز قاعة الحدث وترتيبها قبل بدايته، ثم إخلاء القاعة وإرجاعها كما كانت بعد انتهاء الفعالية. كما يستقبل الحضور ويرحّب بهم، ويعمل ضمن فريق اللوجستيات بإشراف وتوجيه مسؤول القسم.',
        options: []
    }
};

const canvas = document.getElementById('badgeCanvas');
const ctx = canvas.getContext('2d');

const fullNameInput = document.getElementById('fullNameInput');
const ageInput = document.getElementById('ageInput');
const genderInput = document.getElementById('genderInput');
const roleCategoryInput = document.getElementById('roleCategoryInput');
const categoryHintText = document.getElementById('categoryHintText');
const subRoleContainer = document.getElementById('subRoleContainer');
const subRoleLabel = document.getElementById('subRoleLabel');
const subRoleInput = document.getElementById('subRoleInput');
const subRoleHintText = document.getElementById('subRoleHintText');
const emailInput = document.getElementById('emailInput');
const studyStageInput = document.getElementById('studyStageInput');
const addressInput = document.getElementById('addressInput');
const phoneInput = document.getElementById('phoneInput');
const photoInput = document.getElementById('photoInput');
const photoLabelText = document.getElementById('photoLabelText');

const downloadVolunteerBadgeBtn = document.getElementById('downloadBtn');
const volunteerForm = document.getElementById('volunteerForm');
const formMessage = document.getElementById('formMessage');

const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const resetBtn = document.getElementById('resetBtn');

let userPhoto = null;
let selectedPhotoFile = null;
let logoImg = null;
let isVolunteerRegistered = false;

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
    drawVolunteerBadge(true);
};
logoLoader.src = FORUM_LOGO_SRC;

function setStatusMessage(text, type = 'info') {
    if (!formMessage) return;
    if (type === 'error') formMessage.style.color = '#f87171';
    else if (type === 'success') formMessage.style.color = '#4ade80';
    else formMessage.style.color = VOLUNTEER_ACCENT;
    formMessage.textContent = text;
}

function redirectToVolunteerWhatsApp(volunteerData) {
    if (!formMessage) return;
    const roleLabel = volunteerData.badge_role_text || volunteerData.role_category || 'متطوع';
    const text = `مرحباً، أنا ${volunteerData.full_name
}، أكملت تسجيلي كمتطوع (${roleLabel
}) في ملتقى شباب العراق — الموسم السادس.`;
    const waUrl = `https://wa.me/${FORUM_WA_NUMBER
}?text=${encodeURIComponent(text)
}`;

    formMessage.style.color = '#4ade80';
    formMessage.textContent = '';

    const notice = document.createElement('div');
    notice.textContent = 'تم تأكيد تسجيلك كمتطوع بنجاح! تم فتح واتساب في تبويب جديد، ويمكنك أيضاً تحميل بطاقتك من هنا.';

    const waLink = document.createElement('a');
    waLink.href = waUrl;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.className = 'btn btn-submit';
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
    drawVolunteerBadge(true);
}

function getSelectedBadgeRoleText() {
    const cat = roleCategoryInput.value.trim();
    const sub = subRoleInput.value.trim();
    if (!cat) return 'متطوع';
    if (!sub) return cat;
    return `${cat
} • ${sub
}`;
}

function populateSubRolesForCategory(category) {
    subRoleInput.innerHTML = '<option value="">اختر الدور الفرعي</option>';
    subRoleHintText.textContent = '';
    subRoleHintText.hidden = true;

    const data = VOLUNTEER_ROLES_DATA[category];
    if (!data) {
        subRoleContainer.hidden = true;
        categoryHintText.textContent = '';
        categoryHintText.hidden = true;
        return;
    }

    categoryHintText.textContent = data.description;
    categoryHintText.hidden = false;

    if (!data.options || data.options.length === 0) {
        subRoleContainer.hidden = true;
        return;
    }

    subRoleLabel.textContent = `اختيارات قسم (${category
}):`;
    data.options.forEach((item) => {
        const opt = document.createElement('option');
        opt.value = item.value;
        opt.textContent = item.label;
        opt.dataset.note = item.note;
        subRoleInput.appendChild(opt);
    });

    subRoleContainer.hidden = false;
}

function updateSubRoleNote() {
    const selectedOption = subRoleInput.options[subRoleInput.selectedIndex];
    const note = selectedOption ? selectedOption.dataset.note : '';
    if (note) {
        subRoleHintText.textContent = note;
        subRoleHintText.hidden = false;
    } else {
        subRoleHintText.textContent = '';
        subRoleHintText.hidden = true;
    }
}

function drawVolunteerBadge(includeExternalLogo = true) {
    const w = canvas.width;
    const h = canvas.height;
    const accent = VOLUNTEER_ACCENT;

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#071426');
    grad.addColorStop(0.55, '#0c213d');
    grad.addColorStop(1, '#102a4c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, w, 12);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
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
        ctx.fillStyle = '#162944';
        ctx.fillRect((w / 2) - photoR, photoCy - photoR, photoR * 2, photoR * 2);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '700 22px Cairo';
        ctx.fillText('الصورة الشخصية', w / 2, photoCy + 8);
    }
    ctx.restore();

    const badgeRoleText = getSelectedBadgeRoleText();
    ctx.font = '800 20px Cairo';
    const measuredW = ctx.measureText(badgeRoleText).width;
    const pillW = Math.min(w - 110, Math.max(220, measuredW + 52));

    ctx.fillStyle = 'rgba(56, 189, 248, 0.15)';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect((w / 2) - pillW / 2, 622, pillW, 44, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.fillText(badgeRoleText, w / 2, 651);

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

    ctx.fillStyle = '#0284c7';
    ctx.font = '800 18px Cairo';
    ctx.fillText('بطاقة مشاركة تنظيمية — الموسم السادس', w / 2, 920);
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
        drawVolunteerBadge(true);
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
    drawVolunteerBadge(true);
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
    drawVolunteerBadge(true);
}, { passive: false });

canvas.addEventListener('touchend', () => {
    dragging = false;
    insideCircle = false;
});

zoomInBtn.addEventListener('click', () => {
    if (!userPhoto) return;
    zoom = Math.min(3, +(zoom + 0.1).toFixed(2));
    drawVolunteerBadge(true);
});

zoomOutBtn.addEventListener('click', () => {
    if (!userPhoto) return;
    zoom = Math.max(0.5, +(zoom - 0.1).toFixed(2));
    drawVolunteerBadge(true);
});

resetBtn.addEventListener('click', resetPhotoTransform);

roleCategoryInput.addEventListener('change', () => {
    isVolunteerRegistered = false;
    populateSubRolesForCategory(roleCategoryInput.value);
    drawVolunteerBadge(true);
});

subRoleInput.addEventListener('change', () => {
    isVolunteerRegistered = false;
    updateSubRoleNote();
    drawVolunteerBadge(true);
});

fullNameInput.addEventListener('input', () => {
    isVolunteerRegistered = false;
    drawVolunteerBadge(true);
});

phoneInput.addEventListener('input', function () {
    isVolunteerRegistered = false;
    this.value = this.value.replace(/[^0-9]/g, '').slice(0, 11);
});

async function normalizePhotoFile(file) {
    const lowerName = (file.name || '').toLowerCase();
    const isHeic =
        file.type === 'image/heic' ||
        file.type === 'image/heif' ||
        lowerName.endsWith('.heic') ||
        lowerName.endsWith('.heif');

    if (!isHeic) {
        return file;
    }

    if (typeof heic2any === 'function') {
        setStatusMessage('جاري تحويل صورة الآيفون لتتوافق مع النظام...', 'info');
        const convertedBlob = await heic2any({
            blob: file,
            toType: 'image/jpeg',
            quality: 0.85
        });
        const finalBlob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;
        const baseName = (file.name || 'photo').replace(/\.(heic|heif)$/i, '');
        setStatusMessage('', 'info');
        return new File([finalBlob], `${baseName
}.jpg`, { type: 'image/jpeg' });
    }

    return file;
}

function loadFileToBadge(file) {
    selectedPhotoFile = file;
    isVolunteerRegistered = false;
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
            drawVolunteerBadge(true);
            setStatusMessage('تعذر معاينة الصورة في المتصفح؛ جرّب صورة بصيغة أخرى.', 'error');
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
}

photoInput.addEventListener('change', async (e) => {
    const rawFile = e.target.files[0];
    if (!rawFile) return;

    try {
        const normalizedFile = await normalizePhotoFile(rawFile);
        loadFileToBadge(normalizedFile);
    } catch (err) {
        console.error('HEIC conversion error:', err);
        setStatusMessage('تعذر تحميل الصورة؛ جرّب اختيار صورة بصيغة أخرى.', 'error');
    }
});

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];

function makeObjectName(ext) {
    const id = (typeof crypto !== 'undefined' && crypto.randomUUID)
        ? crypto.randomUUID()
        : `${Date.now().toString(16)
}-${Math.random().toString(16).slice(2, 10)
}`;
    return `${id
}.${ext
}`;
}

async function uploadVolunteerPhoto(file) {
    if (!file) throw new Error('PHOTO_MISSING');
    if (file.size > MAX_PHOTO_BYTES) throw new Error('PHOTO_TOO_LARGE');

    const type = (file.type || '').toLowerCase();
    if (type && !ALLOWED_PHOTO_TYPES.includes(type)) throw new Error('PHOTO_BAD_TYPE');

    const extMap = {
        'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp',
        'image/heic': 'heic', 'image/heif': 'heif'
    };
    const ext = extMap[type] || (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    const filePath = makeObjectName(ext);

    const uploadRes = await fetch(
        `${SUPABASE_URL
}/storage/v1/object/${VOLUNTEER_BUCKET
}/${encodeURIComponent(filePath)
}`,
        {
            method: 'POST',
            headers: {
                'apikey': SUPABASE_ANON_KEY,
                'Authorization': `Bearer ${SUPABASE_ANON_KEY
}`,
                'Content-Type': type || 'application/octet-stream'
            },
            body: file
        }
    );

    if (!uploadRes.ok) {
        throw new Error(`UPLOAD_FAILED:${uploadRes.status
}`);
    }

    return filePath;
}

function validateVolunteerForm() {
    const nameVal = fullNameInput.value.trim();
    const ageVal = Number(ageInput.value);
    const genderVal = genderInput.value;
    const roleCatVal = roleCategoryInput.value;
    const subRoleVal = subRoleInput.value;
    const emailVal = emailInput.value.trim();
    const stageVal = studyStageInput ? studyStageInput.value : 'بكلوريوس';
    const addressVal = addressInput.value.trim();
    const phoneVal = phoneInput.value.trim();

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
        setStatusMessage('يرجى إدخال عمر صحيح للمتطوع.', 'error');
        ageInput.focus();
        return null;
    }
    if (!genderVal) {
        setStatusMessage('يرجى اختيار الجنس.', 'error');
        genderInput.focus();
        return null;
    }
    if (!roleCatVal) {
        setStatusMessage('يرجى اختيار الصفة أو القسم التطوعي.', 'error');
        roleCategoryInput.focus();
        return null;
    }
    const hasSubRoles = VOLUNTEER_ROLES_DATA[roleCatVal]?.options?.length > 0;
    if (hasSubRoles && !subRoleVal) {
        setStatusMessage('يرجى اختيار التخصص أو الدور الفرعي.', 'error');
        subRoleInput.focus();
        return null;
    }
    if (emailVal && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(emailVal)) {
        setStatusMessage('يرجى إدخال بريد إلكتروني صحيح.', 'error');
        emailInput.focus();
        return null;
    }
    if (emailVal.length > 100) {
        setStatusMessage('البريد الإلكتروني طويل جداً.', 'error');
        emailInput.focus();
        return null;
    }
    if (studyStageInput && !stageVal) {
        setStatusMessage('يرجى اختيار المرحلة الدراسية.', 'error');
        studyStageInput.focus();
        return null;
    }
    if (!addressVal) {
        setStatusMessage('يرجى إدخال العنوان / السكن.', 'error');
        addressInput.focus();
        return null;
    }
    if (addressVal.length < 2 || addressVal.length > 150) {
        setStatusMessage('العنوان يجب أن يكون بين 2 و150 حرفاً.', 'error');
        addressInput.focus();
        return null;
    }
    if (!/^07[0-9]{9}$/.test(phoneVal)) {
        setStatusMessage('يرجى إدخال رقم هاتف من 11 رقماً يبدأ بـ 07.', 'error');
        phoneInput.focus();
        return null;
    }
    if (!selectedPhotoFile) {
        setStatusMessage('يرجى اختيار الصورة الشخصية.', 'error');
        return null;
    }

    return {
        full_name: nameVal,
        age: ageVal,
        gender: genderVal,
        role_category: roleCatVal,
        sub_role: subRoleVal || null,
        badge_role_text: getSelectedBadgeRoleText(),
        email: emailVal || null,
        study_stage: stageVal,
        address: addressVal,
        phone: phoneVal
    };
}

function getFriendlyErrorMessage(err) {
    const raw = String(err?.message || err || '');
    const lower = raw.toLowerCase();

    if (raw.startsWith('UPLOAD_FAILED:')) {
        return 'تعذّر رفع الصورة. تحقّق من حجمها ونوعها وحاول مرة أخرى.';
    }
    if (raw === 'PHOTO_TOO_LARGE') {
        return 'حجم الصورة كبير جداً. الحد الأقصى 5 ميجابايت.';
    }
    if (raw === 'PHOTO_BAD_TYPE') {
        return 'صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WEBP أو HEIC.';
    }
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

function downloadVolunteerBadgePdf(statusPrefix) {
    const cleanName = (fullNameInput.value.trim() || 'volunteer').replace(/\s+/g, '-');
    const pdfFileName = `IYF6-Volunteer-${cleanName
}.pdf`;
    const isFileProtocol = window.location.protocol === 'file:';

    drawVolunteerBadge(!isFileProtocol);
    let jpegUrl = '';
    try {
        jpegUrl = canvas.toDataURL('image/jpeg', 0.95);
    } catch {
        drawVolunteerBadge(false);
        jpegUrl = canvas.toDataURL('image/jpeg', 0.95);
    } finally {
        drawVolunteerBadge(true);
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

volunteerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const volunteerData = validateVolunteerForm();
    if (!volunteerData) return;

    const submitBtn = volunteerForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    setStatusMessage('جاري إرسال بيانات المتطوع وحفظها...', 'info');

    try {
        const photoPath = await uploadVolunteerPhoto(selectedPhotoFile);

        const response = await fetch(`${SUPABASE_URL
}/rest/v1/volunteers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apikey': SUPABASE_ANON_KEY,
                'Authorization': `Bearer ${SUPABASE_ANON_KEY
}`,
                'Prefer': 'return=minimal'
            },
            body: JSON.stringify({
                ...volunteerData,
                photo_url: photoPath
            })
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(errText || `HTTP ${response.status
}`);
        }

        isVolunteerRegistered = true;
        redirectToVolunteerWhatsApp(volunteerData);
    } catch (err) {
        console.error('volunteer insert failed');
        setStatusMessage(getFriendlyErrorMessage(err), 'error');
    } finally {
        if (submitBtn) submitBtn.disabled = false;
    }
});

downloadVolunteerBadgeBtn.addEventListener('click', () => {
    const volunteerData = validateVolunteerForm();
    if (!volunteerData) return;

    const statusPrefix = isVolunteerRegistered
        ? 'تم تحميل بطاقة التطوع بنجاح.'
        : 'تم التحقق من البيانات وتحميل بطاقة التطوع اضغط "تأكيد التسجيل" لحفظ بياناتك.';

    downloadVolunteerBadgePdf(statusPrefix);
});

document.fonts.ready.then(() => drawVolunteerBadge(true));
