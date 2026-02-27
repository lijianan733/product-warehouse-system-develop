/**
 * Created by nan on 2021/1/15
 * 可选配置块
 * 控制一整块区域内容的显示隐藏，与uxfieldset功能相同,
 * 模拟了field的部分必须功能
 */
Ext.define('Ext.ux.form.field.OptionalConfigContainer', {
    extend: 'Ext.container.Container',
    alias: 'widget.optionalconfigcontainer',
    containerConfig: null,
    containerItems: null,
    allowBlank: true,
    title: null,
    name: null,
    initExpand: true,//初始化后是否展开
    state: null,//expand or collage
    getValue: function () {
        var me = this;
        var container = me.getComponent('container');
        var toolbar = me.getComponent('templateConfigToolBar');
        var switchBtn = toolbar.getComponent('switchBtn');
        if (switchBtn.count % 2) {
            return null;
        } else {
            var result = container.getValue();
            return result;
        }
    },
    setValue: function (data) {
        var me = this;
        var container = me.getComponent('container');
        if (data) {
            var toolbar = me.getComponent('templateConfigToolBar');
            var switchBtn = toolbar.getComponent('switchBtn');
            switchBtn.count = 1;
            switchBtn.handler();
            container.setValue(data);
        }
    },
    isValid: function () {
        var me = this;
        var container = me.getComponent('container');
        return container.isValid();
    },
    getName: function () {
        return this.name;
    },
    getErrors: function () {
        var me = this;
        return '该输入项不允许为空'
    },
    getFieldLabel: function () {
        return this.title;
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'toolbar',
                color: 'black',
                width: '100%',
                bodyStyle: 'border-color:white;',
                border: '0 0 1 0',
                itemId: 'templateConfigToolBar',
                items: [
                    {
                        xtype: 'displayfield',
                        fieldLabel: false,
                        value: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey(me.title) + '</font>'
                    },
                    {
                        xtype: 'button',
                        itemId: 'switchBtn',
                        iconCls: me.initExpand ? 'icon_cancel' : 'icon_add',
                        count: me.initExpand ? 0 : 1,
                        hidden: !me.allowBlank,
                        componentCls: 'btnOnlyIcon',
                        handler: function () {
                            var btn = this;
                            var toolbar = this.ownerCt;
                            var outContainer = toolbar.ownerCt;
                            var container = outContainer.getComponent('container');
                            if (btn.count % 2) {
                                container.setDisabled(false);
                                container.show();
                                btn.setIconCls('icon_cancel');
                            } else {
                                container.setDisabled(true);
                                container.hide();
                                btn.setIconCls('icon_add');
                            }
                            btn.count++;
                        },
                    }
                ]
            },
            Ext.Object.merge({
                xtype: 'uxfieldcontainer',
                itemId: 'container',
                name: 'container',
                width: '100%',
                autoScroll: true,
                disabled: me.initExpand ? false : true,
                hidden: me.initExpand ? false : true,
                defaults: {
                    width: 450,
                    margin: '10 25 0 25',
                },
                items: me.containerItems
            }, me.containerConfig)
        ];
        me.callParent();
    }
})
