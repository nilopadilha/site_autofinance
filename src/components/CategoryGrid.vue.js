/// <reference types="C:/Users/nilop/projeto_web_vue/site_autofinance/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="C:/Users/nilop/projeto_web_vue/site_autofinance/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { Car, Bike, Zap, Trophy, Gem, History, Compass, LayoutGrid } from 'lucide-vue-next';
const categories = [
    { name: 'SUV', icon: Compass },
    { name: 'Hatch', icon: Car },
    { name: 'Sedan', icon: LayoutGrid },
    { name: 'Picape', icon: Trophy },
    { name: 'Premium', icon: Gem },
    { name: 'Motos', icon: Bike },
    { name: 'Híbridos', icon: Zap },
    { name: 'Antigos', icon: History },
];
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "max-w-7xl mx-auto px-4" },
});
/** @type {__VLS_StyleScopedClasses['max-w-7xl']} */ ;
/** @type {__VLS_StyleScopedClasses['mx-auto']} */ ;
/** @type {__VLS_StyleScopedClasses['px-4']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4" },
});
/** @type {__VLS_StyleScopedClasses['grid']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-cols-2']} */ ;
/** @type {__VLS_StyleScopedClasses['sm:grid-cols-4']} */ ;
/** @type {__VLS_StyleScopedClasses['lg:grid-cols-8']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
for (const [cat] of __VLS_vFor((__VLS_ctx.categories))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        key: (cat.name),
        ...{ class: "flex flex-col items-center justify-center gap-4 p-8 bg-white border border-zinc-200 group transition-all duration-300 hover:border-black hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1" },
    });
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['p-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['border']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-zinc-200']} */ ;
    /** @type {__VLS_StyleScopedClasses['group']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-all']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:border-black']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:-translate-y-1']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "w-12 h-12 flex items-center justify-center bg-zinc-50 rounded-full group-hover:bg-brand-red group-hover:text-white transition-colors duration-300" },
    });
    /** @type {__VLS_StyleScopedClasses['w-12']} */ ;
    /** @type {__VLS_StyleScopedClasses['h-12']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-zinc-50']} */ ;
    /** @type {__VLS_StyleScopedClasses['rounded-full']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:bg-brand-red']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:text-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-colors']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
    const __VLS_0 = (cat.icon);
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
        size: (24),
        strokeWidth: "2.5",
    }));
    const __VLS_2 = __VLS_1({
        size: (24),
        strokeWidth: "2.5",
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "font-black uppercase text-[10px] tracking-[0.2em] text-zinc-400 group-hover:text-black transition-colors" },
    });
    /** @type {__VLS_StyleScopedClasses['font-black']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-[0.2em]']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-zinc-400']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:text-black']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-colors']} */ ;
    (cat.name);
    // @ts-ignore
    [categories,];
}
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=CategoryGrid.vue.js.map