/**
 * @author xiu
 * @date 2023/8/17
 */
Ext.define('Ext.ux.form.SwitchFieldContainer', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.switchfield',
    layout: 'hbox',
    defaults: {},
    switchBtn: null,
    forntContainer: null,
    laterContainer: null,
    initComponent: function () {
        const me = this;
        // 条件
        // 1.itemId与name需保持一致
        // 2.修改了getValue就得连setValue一起修改
        me.width = me.width + 25;
        me.items = [
            Ext.Object.merge({
                xtype: 'uxfieldcontainer',
                itemId: 'front',
                name: 'front',
                isFilter: true,
                layout: 'hbox',
                flex: 1,
                defaults: {},
                items: [
                    {
                        xtype: 'numberfield',
                        itemId: 'frontValue',
                        name: 'frontValue',
                        flex: 1,
                        emptyText: 'front',
                        hideTrigger: true,
                        minValue: 0,
                        fieldLabel: i18n.getKey('front')
                    },
                ]
            }, me.forntContainer || {}),
            Ext.Object.merge({
                xtype: 'uxfieldcontainer',
                itemId: 'later',
                name: 'later',
                hidden: true,
                isFilter: true,
                layout: 'hbox',
                flex: 1,
                defaults: {},
                items: [
                    {
                        xtype: 'numberfield',
                        itemId: 'laterValue',
                        name: 'laterValue',
                        flex: 1,
                        emptyText: 'later',
                        hideTrigger: true,
                        minValue: 0,
                        fieldLabel: i18n.getKey('later')
                    },
                ]
            }, me.laterContainer || {}),
            Ext.Object.merge({
                xtype: 'button',
                iconCls: 'icon_switch_type',
                componentCls: "btnOnlyIcon",
                itemId: 'switch',
                name: 'switch',
                isFilter: false,
                recordClick: false, //记录点击
                tooltip: '更换输入模式',
                getValue: Ext.emptyFn,
                getName: Ext.emptyFn,
                width: 25,
                handler: function (btn) {
                    const container = btn.ownerCt,
                        items = container.items.items,
                        compName = [];

                    // 获取两容器的itemId
                    items.forEach(item => (item.isFilter) && (compName.push(item.itemId)));

                    // 更换类型组件
                    compName.forEach(item => {
                        const comp = container.getComponent(item);
                        comp.setVisible(btn.recordClick);
                        comp.setDisabled(!btn.recordClick);
                        btn.recordClick = !btn.recordClick;
                    });

                    // 点击取反
                    btn.recordClick = !btn.recordClick;
                }
            }, me.switchBtn || {})
        ];
        me.callParent();
    },
    getValue: function () {
        const me = this,
            items = me.items.items;
        var result = {};
        items.forEach(item => {
            if (!item.hidden && item.isFilter) {
                result = {
                    value: item.diyGetValue ? item.diyGetValue() : item.getValue(),
                    type: item.name
                }
            }
        })
        return result;
    },
    setValue: function (data) {
        const me = this,
            items = me.items.items,
            {value, type} = data,
            switchBtn = me.getComponent('switch'),
            typeComp = me.getComponent(type),
            compName = [];

        // 获取两容器的itemId
        items.forEach(item => (item.isFilter) && (compName.push(item.itemId)));

        const lastComp = me.getComponent(compName[1]);

        // 根据数据类型更换组件
        type === lastComp.name && switchBtn.handler(switchBtn);
        typeComp.diySetValue ? typeComp.diySetValue(value) : typeComp.setValue(value);
    },
})
