/**
 * @Description:
 * @author nan
 * @date 2023/7/24
 */
Ext.define("CGP.pagecontentschemav3.view.TagsField", {
    extend: 'Ext.ux.form.field.ArrayDataField',
    alias: 'widget.tags_field',
    name: 'tags',
    itemId: 'tags',
    minHeight: 50,
    grow: true,
    maxHeight: 100,
    resultType: 'Array',
    allowChangSort: true,
    fieldLabel: ('标签组'),
    emptyText: '值为一数组,如：["id","color"]',
    initComponent: function () {
        var me = this;

        me.diyInputComponent = {
            xtype: 'multicombobox',
            itemId: 'tag',
            name: 'tag',
            margin: '5 25',
            width: 350,
            valueField: 'value',
            displayField: 'display',
            multiSelect: me.multiSelect,
            fieldLabel: ('标签'),
            tipInfo: '以下标签,每个层只能配置一个',
            titleField: 'title',//这是为view视图添加提示文本,如果组件自己定义了tpl,则无法生效
            store: {
                /**
                 * \\192.168.26.200\Share2\CGP\builder配置\PCS
                 * Builder-Cut（刀线 灰色）
                 * Composing-Cut：刀线 紅色
                 * Finished（成品线）
                 * Bleeds（出血线）
                 *    出血线：在出血线内的内容有可能在生产后没法完全显示
                 * Safe（安全线）
                 *    安全线：在安全线内的内容在生产后可以完全显示
                 * Foreground（前景）
                 *    前景层：只能添加透明的图片，图片显示大小固定与PC相同，目前不能进行编辑
                 * Design（设计）
                 *    设计层：等同于自由元素容器，可添加 图片和文字
                 * Background (背景)
                 *    背景层：可添加图片，图片显示大小固定与PC相同,
                 * display(显示层)
                 */
                xtype: 'store',
                fields: ['value', 'display', 'title'],
                data: [
                    {
                        value: 'Builder-Cut',
                        display: 'Builder-Cut(刀线 灰色)',
                        title: '刀线 灰色'
                    },
                    {
                        value: 'Composing-Cut',
                        display: 'Composing-Cut(刀线 紅色)',
                        title: '刀线 紅色'
                    },
                    {
                        value: 'Production-Cut',
                        display: 'Production-Cut(生产预览刀线)',
                        title: '生产预览刀线（可变颜色）'
                    },
                    {
                        value: 'Finished',
                        display: 'Finished(成品线)',
                        title: '成品线：布料相关产品用的成品线'
                    },
                    {
                        value: 'Composing-Bleeds',
                        display: 'Composing-Bleeds(出血线 品紅色)',
                        title: '出血线：在出血线内的内容有可能在生产后没法完全显示'
                    }, {
                        value: 'Builder-Bleeds',
                        display: 'Builder-Bleeds(出血线 灰色線)',
                        title: '出血线：在出血线内的内容有可能在生产后没法完全显示'
                    },
                    {
                        value: 'Production-Bleeds',
                        display: 'Production-Bleeds(生产预览出血线)',
                        title: '生产预览出血线（可变颜色）'
                    },
                    {
                        value: 'Safe',
                        display: 'Safe(安全线)',
                        title: '安全线：在安全线内的内容在生产后可以完全显示'
                    }, {
                        value: 'Composing-Folding',
                        display: 'Composing-Folding：綠色',
                    }, {
                        value: 'Builder-Folding',
                        display: 'Builder-Folding：灰色線',
                    },
                    {
                        value: 'Production-Folding',
                        display: 'Production-Folding：生产预览折线',
                        title: '生产预览折线(可变颜色)'
                    },
                    {
                        value: 'position line',
                        display: 'position line(對位線)',
                    },
                    {
                        value: 'Beer-line',
                        display: 'Beer-line(啤线)',
                    },
                    {
                        value: 'Mask',
                        display: 'Mask(遮罩)',
                        title: '显示层：只能用于内容显示,不能编辑'
                    },
                    {
                        value: 'Mask100',
                        display: 'Mask100(遮罩不透明)',
                        title: '遮罩不透明'
                    },
                    {
                        value: 'Mask50',
                        display: 'Mask50(遮罩半透明)',
                        title: '遮罩半透明'
                    }, {
                        value: 'FixedText',
                        display: 'FixedText(固定文本)',
                        title: '显示层：只能用于内容显示,不能编辑'
                    }, {
                        value: 'VariableText',
                        display: 'VariableText(可变文本：如序号、角码)',
                        title: '显示层：只能用于内容显示,不能编辑'
                    }, {
                        value: 'Foreground',
                        display: 'Foreground(前景)',
                        title: '前景层：只能添加透明的图片，图片显示大小固定与PC相同，目前不能进行编辑'
                    }, {
                        value: 'Design',
                        display: 'Design(设计)',
                        title: '设计层：等同于自由元素容器，可添加 图片和文字'
                    },
                    {
                        value: 'Background',
                        display: 'Background (背景)',
                        title: '背景层：可添加图片，图片显示大小固定与PC相同'
                    }
                ]
            },
        }

        me.callParent();
    }
})
