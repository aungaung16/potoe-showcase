const flavors = [
    {
        id: 'mala',
        no: '01',
        bgWord: 'MALA',
        name: 'Sichuan Mala',
        subtitle: 'SPICE FLAVOUR',
        tag: 'SPICY RESERVE',
        desc: 'ရှောင်လင်ငရုတ်သီးနှင့် စီချွမ်မာလာ အစပ်အဟပ်တို့ဖြင့် ရွှေရောင်လှိုင်းတွန့် အာလူးသားစစ်စစ်ကို ပေါင်းစပ်ကြော်လှော်ထားသော အဆင့်မြင့် အစပ်အရသာ။',
        price: 2800,
        intensity: 5,
        image: './assets/mala.png',
        stageBg: 'radial-gradient(circle at 52% 45%, #A61D19 0%, #4A0B0A 56%, #180303 100%)',
        boxGradient: 'linear-gradient(155deg, #B91C1C 0%, #7F1D1D 58%, #450A0A 100%)',
        accent: '#FCA5A5',
        garnishes: [
            { label: '🌶️', size: '48px', top: '16%', left: '18%', depth: 34, rot: -25, dur: '6.2s' },
            { label: '🌶️', size: '36px', top: '72%', left: '14%', depth: 24, rot: 40, dur: '7.4s' },
            { label: '🌶️', size: '42px', top: '24%', right: '22%', depth: 38, rot: 115, dur: '5.8s' },
            { label: '●', size: '14px', top: '65%', right: '26%', depth: 18, rot: 0, dur: '4.8s', color: '#450A0A' }
        ]
    },
    {
        id: 'tomato',
        no: '02',
        bgWord: 'TOMATO',
        name: 'Tomato',
        subtitle: 'SUN-RIPENED',
        tag: 'GARDEN CLASSIC',
        desc: 'နေရောင်အောက်မှာ မှည့်ဝင်းနေတဲ့ ခရမ်းချဉ်သီး အနှစ်စစ်စစ်၏ ချဉ်ပြုံးပြုံးအရသာကို လှိုင်းတွန့်အာလူးကြော်ပေါ်တွင် အချိုးကျ ဖြူးထားပါသည်။',
        price: 2500,
        intensity: 3,
        image: './assets/tomato.png',
        stageBg: 'radial-gradient(circle at 52% 45%, #D93829 0%, #6E1611 56%, #1D0605 100%)',
        boxGradient: 'linear-gradient(155deg, #E11D48 0%, #B91C1C 58%, #7F1D1D 100%)',
        accent: '#FECACA',
        garnishes: [
            { label: '🍅', size: '50px', top: '18%', left: '16%', depth: 30, rot: -15, dur: '6.6s' },
            { label: '🍅', size: '34px', top: '74%', left: '20%', depth: 20, rot: 22, dur: '5.9s' },
            { label: '🌿', size: '36px', top: '20%', right: '21%', depth: 36, rot: 35, dur: '7.1s' },
            { label: '🍅', size: '44px', top: '68%', right: '22%', depth: 28, rot: -30, dur: '6.3s' }
        ]
    },
    {
        id: 'seaweed',
        no: '03',
        bgWord: 'SEAWEED',
        name: 'Seaweed',
        subtitle: 'ROASTED NORI',
        tag: 'SAVORY UMAMI',
        desc: 'မွှေးပျံ့ကြွပ်ရွတဲ့ ပင်လယ်ရေညှိလွှာစစ်စစ်ကို ပင်လယ်ဆားအနည်းငယ်နှင့် ရောစပ်ထားပြီး စားလို့မဝနိုင်အောင် ကြွပ်ရွနေစေပါသည်။',
        price: 2600,
        intensity: 3,
        image: './assets/seaweed.png',
        stageBg: 'radial-gradient(circle at 52% 45%, #2D8A34 0%, #124219 56%, #051608 100%)',
        boxGradient: 'linear-gradient(155deg, #15803D 0%, #166534 58%, #052E16 100%)',
        accent: '#BBF7D0',
        garnishes: [
            { label: '🌿', size: '42px', top: '17%', left: '19%', depth: 32, rot: -20, dur: '6.4s' },
            { label: '🍃', size: '38px', top: '70%', left: '16%', depth: 26, rot: 45, dur: '5.7s' },
            { label: '🌿', size: '34px', top: '22%', right: '24%', depth: 22, rot: 110, dur: '7.2s' },
            { label: '🍃', size: '44px', top: '66%', right: '21%', depth: 38, rot: -15, dur: '6.1s' }
        ]
    },
    {
        id: 'cheese',
        no: '04',
        bgWord: 'CHEESE',
        name: 'Cheese',
        subtitle: 'AGED CHEDDAR',
        tag: 'RICH & CREAMY',
        desc: 'ဆိမ့်အိပြီး နံ့မွှေးတဲ့ ချိစ်စစ်စစ်အမှုန့်များကို လှိုင်းတွန့်အာလူးသားပေါ်တွင် အပြည့်အဝ ဖုံးအုပ်ထားသဖြင့် တစ်ကိုက်ချင်းစီ ပြည့်ဝနေစေသည်။',
        price: 2800,
        intensity: 4,
        image: './assets/cheese.png',
        stageBg: 'radial-gradient(circle at 52% 45%, #D97706 0%, #78350F 56%, #241004 100%)',
        boxGradient: 'linear-gradient(155deg, #F59E0B 0%, #D97706 58%, #92400E 100%)',
        accent: '#FEF08A',
        garnishes: [
            { label: '🧀', size: '50px', top: '16%', left: '17%', depth: 35, rot: -18, dur: '6.8s' },
            { label: '🧀', size: '36px', top: '72%', left: '18%', depth: 24, rot: 32, dur: '5.5s' },
            { label: '🧀', size: '42px', top: '26%', right: '22%', depth: 30, rot: 65, dur: '6.9s' },
            { label: '✦', size: '24px', top: '68%', right: '25%', depth: 18, rot: 0, dur: '4.9s', color: '#FEF08A' }
        ]
    },
    {
        id: 'bbq',
        no: '05',
        bgWord: 'BBQ',
        name: 'BBQ',
        subtitle: 'SMOKY HICKORY',
        tag: 'GRILL HOUSE',
        desc: 'မီးကင်နံ့သင်းသင်း ဘာဘီကျူးဆော့စ်အနှစ်နှင့် ဟင်းခတ်အမွှေးအကြိုင်များ ရောစပ်ထားသော လူကြိုက်အများဆုံး အရသာပြင်းပြင်းလေး။',
        price: 2600,
        intensity: 4,
        image: './assets/bbq.png',
        stageBg: 'radial-gradient(circle at 52% 45%, #6B2412 0%, #341007 56%, #120502 100%)',
        boxGradient: 'linear-gradient(155deg, #5C1D0E 0%, #3B1208 58%, #1C0803 100%)',
        accent: '#FDBA74',
        garnishes: [
            { label: '🔥', size: '44px', top: '19%', left: '18%', depth: 34, rot: -10, dur: '5.6s' },
            { label: '🥩', size: '42px', top: '71%', left: '17%', depth: 28, rot: 20, dur: '6.7s' },
            { label: '🔥', size: '34px', top: '23%', right: '22%', depth: 24, rot: 14, dur: '6.2s' },
            { label: '✨', size: '26px', top: '66%', right: '25%', depth: 18, rot: 0, dur: '5.1s' }
        ]
    },
    {
        id: 'original',
        no: '06',
        bgWord: 'CLASSIC',
        name: 'Potato Chips',
        subtitle: 'ORIGINAL SEA SALT',
        tag: 'PURE ORIGINAL',
        desc: 'မူလအာလူးသားစစ်စစ်၏ သဘာဝအချိုဓာတ်နှင့် ပင်လယ်ဆားနုနုလေးကိုသာ ပေါင်းစပ်ကြော်လှော်ထားသော ဂန္ထဝင်ကြွပ်ရွအရသာ။',
        price: 2500,
        intensity: 2,
        image: './assets/original.png',
        stageBg: 'radial-gradient(circle at 52% 45%, #0263C7 0%, #07336B 56%, #031226 100%)',
        boxGradient: 'linear-gradient(155deg, #0077E6 0%, #0055B8 62%, #003575 100%)',
        accent: '#FDE047',
        garnishes: [
            { label: '🥔', size: '48px', top: '18%', left: '17%', depth: 30, rot: -22, dur: '6.5s' },
            { label: '🧂', size: '34px', top: '72%', left: '20%', depth: 22, rot: 18, dur: '5.8s' },
            { label: '🥔', size: '40px', top: '24%', right: '22%', depth: 36, rot: 35, dur: '7.0s' },
            { label: '✦', size: '24px', top: '68%', right: '24%', depth: 18, rot: 0, dur: '4.6s', color: '#FDE047' }
        ]
    }
];