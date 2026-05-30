import VehicleCard from './VehicleCard.vue';
const __VLS_props = defineProps();
const __VLS_emit = defineEmits(['select']);
const __VLS_ctx = {
    ...{},
    ...{},
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "grid grid-cols-1 md:grid-cols-12 gap-6" },
});
/** @type {__VLS_StyleScopedClasses['grid']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-cols-1']} */ ;
/** @type {__VLS_StyleScopedClasses['md:grid-cols-12']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
for (const [vehicle, index] of __VLS_vFor((__VLS_ctx.vehicles))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        key: (vehicle.id),
        ...{ class: ([
                'md:col-span-6 lg:col-span-4',
                index === 0 ? 'lg:col-span-8 lg:row-span-2' : '',
                index === 3 ? 'lg:col-span-6' : '',
                index === 4 ? 'lg:col-span-6' : ''
            ]) },
    });
    /** @type {__VLS_StyleScopedClasses['md:col-span-6']} */ ;
    /** @type {__VLS_StyleScopedClasses['lg:col-span-4']} */ ;
    const __VLS_0 = VehicleCard;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
        ...{ 'onClick': {} },
        vehicle: (vehicle),
        isLarge: (index === 0),
    }));
    const __VLS_2 = __VLS_1({
        ...{ 'onClick': {} },
        vehicle: (vehicle),
        isLarge: (index === 0),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    let __VLS_5;
    const __VLS_6 = ({ click: {} },
        { onClick: (...[$event]) => {
                __VLS_ctx.$emit('select', vehicle);
                // @ts-ignore
                [vehicles, $emit,];
            } });
    var __VLS_3;
    var __VLS_4;
    // @ts-ignore
    [];
}
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({
    emits: {},
    __typeProps: {},
});
export default {};
//# sourceMappingURL=BentoGrid.vue.js.map