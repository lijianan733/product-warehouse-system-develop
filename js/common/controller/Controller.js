Ext.define('CGP.common.controller.Controller', {


    constructor: function () {
        var me = this;
        me.callParent(arguments);

    },
    /**
     *
     * @param builderUrl
     * @param action
     * @param productInstanceId
     * @param website
     * @param isNeedCustoms 是否需要报关
     * @param isConfirmCustomsCategory 是否已确定报关分类
     * @param productId
     * @param orderLineItemId 订单项id
     * @param orderLineItemStore 订单项store
     * @param isCustomsCategoryCanMultiSelect 是否有多个报关分类可供选择
     * @param customsProductInfoId 报关分类id
     * @param isShowCustomsCategory 是否需要显示报关分类相关业务
     */
    builderPreview: function (builderUrl, action, productInstanceId, website, isNeedCustoms,
                              isConfirmCustomsCategory, customsCategoryDTOList, orderLineItemId,
                              orderLineItemStore, isCustomsCategoryCanMultiSelect, customsProductInfoId, isShowCustomsCategory) {
        var websiteUrl = system.config.website['whitelabel'];
        var html;
        var src = '';
        src = new Ext.Template(builderUrl).apply({
            productInstanceId: productInstanceId,
            token: Ext.util.Cookies.get('token'),
            locale: Ext.util.Cookies.get('lang'),
            website: websiteUrl,
            action: action,
            productId: false
        });
        if (src.indexOf('isPreview=') == -1) {
            if (src.indexOf('?') == -1) {
                src += '?isPreview=' + true;
            } else {
                src += '&isPreview=' + true;
            }
        }
        if (src.indexOf('access_token=') == -1) {
            if (src.indexOf('?') == -1) {
                src += '?access_token=' + Ext.util.Cookies.get('token') + '&token_type=bearer';
            } else {
                src += '&access_token=' + Ext.util.Cookies.get('token') + '&token_type=bearer';
            }
        }
        if (src.indexOf('productInstanceId=') == -1) {
            if (src.indexOf('?') == -1) {
                src += '?productInstanceId=' + productInstanceId;
            } else {
                src += '&productInstanceId=' + productInstanceId;
            }
        }
        html = '<iframe style="border:none;" src="' + src + '" width="100%" height="100%"></iframe>';
        var window = new Ext.window.Window({
            modal: true,
            width: 700,
            height: 700,
            frame: false,
            maximizable: true,
            title: i18n.getKey('edit'),
            layout: 'border',
            maximized: true,
            collapsible: true,
            items: [],
            bbar: {
                hidden: !(isShowCustomsCategory && isNeedCustoms && isCustomsCategoryCanMultiSelect),//是否需要显示报关相关业务，需要报关，且有多个报关分类可供选择时显示
                items: [
                    {
                        xtype: 'combo',
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                {
                                    name: '_id',
                                    type: 'string'
                                },
                                {
                                    name: 'outName',
                                    type: 'string'
                                }
                            ],
                            data: customsCategoryDTOList
                        }),
                        valueField: '_id',
                        itemId: 'customsCategoryCombo',
                        displayField: 'outName',
                        editable: false,
                        emptyText: '--select--',
                        value: customsProductInfoId,
                        fieldLabel: i18n.getKey('select') + i18n.getKey('customsCategory')
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('save') + i18n.getKey('customsCategory'),
                        record: null,//该产品的报关要素记录
                        handler: function (btn) {
                            var customsCategory = btn.ownerCt.getComponent('customsCategoryCombo').getValue();

                            if (!Ext.isEmpty(customsCategory)) {
                                var url = adminPath + 'api/orderItems/' + orderLineItemId + '/checkCustomsCategory?customsCategoryId=' + customsCategory;
                                JSAjaxRequest(url, "PUT", true, null, i18n.getKey('saveSuccess'), function (require, success, response) {
                                    var record = orderLineItemStore.findRecord('id', orderLineItemId);
                                    record.set('customsCategoryId', customsCategory);
                                    orderLineItemStore.fireEvent('datachanged', orderLineItemStore);
                                });
                            }
                        }
                    }
                ]
            },
            listeners: {
                //只有在渲染后再加入iframe，不然渲染时报错
                afterrender: function (view) {
                    view.add([
                        {
                            region: 'center',
                            xtype: 'panel',
                            frame: false,
                            layout: 'fit',
                            html: html
                        }
                    ])
                }
            }
        });
        window.show();
    },
    /**
     * 跳转查看pcs
     */
    checkPCSConfig: function (pcsId) {
        //根据内容跳到v2还是v3
        var url = adminPath + 'api/pageContentSchemas/' + pcsId;
        JSAjaxRequest(url, 'GET', true, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var version = responseText.data.structVersion;
                    var str = '';
                    if (version == 2) {
                        str = ''
                    } else {
                        str = 'V3';
                    }
                    JSOpen({
                        id: `pagecontentschemapage${str.toLowerCase()}`,
                        url: path + `partials/pagecontentschema${str.toLowerCase()}/main.html?pageContentSchemaId=` + pcsId,
                        title: i18n.getKey(`pageContentSchema${str}`),
                        refresh: true
                    });
                }
            }
        }, false);
    }


})
