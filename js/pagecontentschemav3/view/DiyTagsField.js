/**
 * @Description:
 * @author nan
 * @date 2023/7/24
 */
Ext.define("CGP.pagecontentschemav3.view.DiyTagsField", {
    extend: 'Ext.ux.form.field.ArrayDataField',
    alias: 'widget.diyTags_field',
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
            displayField: 'key',
            multiSelect: me.multiSelect,
            fieldLabel: ('标签'),
            tipInfo: '以下标签,每个层只能配置一个',
            titleField: 'title',//这是为view视图添加提示文本,如果组件自己定义了tpl,则无法生效
            store: me.store,
        }

        me.callParent();
    }
})
