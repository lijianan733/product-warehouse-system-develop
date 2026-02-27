/**
 * @author xiu
 * @date 2023/12/8
 */
Ext.define('CGP.product.view.managerskuattribute.view.DescriptionAttributePanel', {
    extend: 'Ext.panel.Panel',
    layout: 'fit',
    autoScroll: true,
    attributeVersionId: null,
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller'),
            defaults = Ext.create('CGP.product.view.managerskuattribute.defaults.DescriptionAttributeDefaults'),
            {config, test} = defaults,
            {
                attributeVersionId
            } = config;
        me.tbar = [
            {
                xtype: 'button',
                iconCls: 'icon_save',
                text: i18n.getKey('保存'),
                handler: function (btn) {
                    var panel = btn.ownerCt.ownerCt,
                        form = panel.getComponent('form'),
                        value = form.diyGetValue(),
                        url = adminPath + `api/productDescriptionAttributes/versionedProductAttributes/${attributeVersionId}`

                    if (value?.length) {
                        if (form.isValid()) {
                            // 保存属性值请求
                            controller.asyncEditQuery(url, value, true, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        console.log(responseText)
                                    }
                                }
                            })
                        }
                    } else {
                        Ext.Msg.alert('提示', '请添加描述属性!');
                    }
                }
            },
            {
                xtype: 'button',
                iconCls: 'icon_add',
                text: i18n.getKey('添加'),
                handler: function (btn) {
                    var panel = btn.ownerCt.ownerCt,
                        url = adminPath + `api/productDescriptionAttributes/versionedProductAttributes/${attributeVersionId}`,
                        controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller'),
                        form = panel.getComponent('form'),
                        value = form.diyGetValue(),
                        idGather = [];

                    value?.forEach(item => {
                        const {attributeId, code, value} = item;
                        idGather.push(attributeId);
                    })

                    controller.editQuery(url, value, true);
                    controller.createSelectDescription(form, {
                        versionedAttributeId: attributeVersionId,
                        data: idGather
                    })
                }
            },
        ];
        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                autoScroll: true,
                defaults: {
                    margin: '10 25 5 25',
                    allowBlank: false,
                },
                layout: 'vbox',
                diyGetValue: function () {
                    const me = this,
                        result = [],
                        items = me.items.items;
                    items.forEach(item => {
                        result.push(item.diyGetValue ? item.diyGetValue() : item.getValue());
                    })
                    return result;
                },
                diySetValue: function (data) {
                    const me = this;
                    data.forEach(item => {
                        me.add(controller.createConditionComp(item));
                    })
                },
                items: []
            },
        ];
        me.callParent();
        me.on('afterrender', function (comp) {
            // 查询属性请求 me.attributeVersionId
            comp.getDescriptionAttribute(attributeVersionId);
        })
    },
    getDescriptionAttribute: function (attributeVersionId) {
        const me = this,
            controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller'),
            url = adminPath + 'api/productDescriptionAttributes/versionedProductAttributes/' + attributeVersionId,
            data = controller.getQuery(url);

        me.renderData(data);
    },
    renderData: function (data) {
        const me = this,
            controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller'),
            form = me.getComponent('form');

        data?.forEach(item => {
            form.add(controller.createConditionComp(item));
        })
    }
})