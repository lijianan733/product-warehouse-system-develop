/**
 * @Description:
 * @author nan
 * @date 2023/7/24
 */
Ext.define("CGP.pagecontentschemav3.view.EffectTypeField", {
    extend: 'Ext.form.field.ComboBox',
    alias: 'widget.effect_type_field',
    //标识该层的作用
    name: 'effectType',
    tipInfo: '每一种工艺都需要单独出一份档案<br>' +
        '每层只能配置一个effectType',
    displayField: 'value',
    valueField: 'value',
    titleField: 'display',
    editable: false,//不允许手输
    queryMode: 'local',
    itemId: 'effectType',
    value: 'Printing',
    fieldLabel: ('effectType'),
    store: {
        xtype: 'store',
        fields: [
            {
                name: 'display',
                type: 'string'
            },
            {
                name: 'value',
                type: 'string'
            },
        ],
        data: [
            {
                display: 'Printing(印刷)',
                value: 'Printing'
            }, {
                display: 'Embroidery(刺绣)',
                value: 'Embroidery'
            }, {
                display: 'UV',
                value: 'UV'
            }, {
                display: 'Glittering(闪光)',
                value: 'Glittering'
            }, {
                display: 'Embossing(压花)',
                value: 'Embossing'
            }, {
                display: 'Carve(雕刻)',
                value: 'Carve'
            }, {
                display: 'Laser(激光)',
                value: 'Laser'
            }, {
                display: 'Emboss(击凸)',
                value: 'Emboss'
            }, {
                display: 'Deboss(击凹)',
                value: 'Deboss'
            }, {
                display: 'GoldFoilStamping(烫金)',
                value: 'GoldFoilStamping'
            }, {
                display: 'SilverFoilStamping(烫银)',
                value: 'SilverFoilStamping'
            }
        ]
    },
})