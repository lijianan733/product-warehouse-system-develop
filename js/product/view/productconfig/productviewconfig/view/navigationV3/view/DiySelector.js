/**
 * @Description: id  code jsonPath的路径选择器
 * @author nan
 * @date 2024/3/2
 */
Ext.define("CGP.product.view.productconfig.productviewconfig.view.navigationV3.view.DiySelector", {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.diy_selector',
    layout: {
        type: 'hbox',
        align: 'center',
        pack: 'center'
    },
    selectorType: 'idSelector',//idSelector or jsonPathSelector or codeSelector
    defaults: {},
    productViewConfigId: null,
    targetConfig: null,//inputField的配置
    choiceFn: null,
    getName: function () {
        return this.name;
    },
    setValue: function (data) {
        var me = this;
        me.getComponent('target').setValue(data);
    },
    getErrors: function () {
        return '不允许为空';
    },
    isValid: function () {
        return this.getComponent('target').isValid();
    },
    getValue: function () {
        var me = this;
        var target = me.getComponent('target').getValue();
        return target;
    },
    initComponent: function () {
        var me = this;
        me.items = [
            Ext.Object.merge({
                xtype: 'numberfield',
                flex: 1,
                name: 'target',
                hideLabel: true,
                itemId: 'target',
                margin: '0 5 0 0',
                readOnly: false,
                allowBlank: false,
                fieldLabel: i18n.getKey('target')
            }, me.targetConfig),
            {
                xtype: 'button',
                text: i18n.getKey('choice'),
                width: 50,
                handler: me.choiceFn || function (btn) {
                    var component = btn.ownerCt.getComponent('target');
                    var targetSelector = btn.ownerCt.ownerCt;
                    var controller = Ext.create('CGP.product.view.productconfig.productviewconfig.view.navigationV3.controller.Controller');
                    controller.getSimplifyBom(me.productViewConfigId, component, me.selectorType, targetSelector);
                }
            }
        ];
        me.callParent(arguments)
    }
})
