/**
 * @Description:产品默认媒体图的选定策略
 *              如果没配置，则用媒体图那里的默认图，如果配置了，
 * @author nan
 * @date 2025/3/28
 */
Ext.onReady(function () {
    var productId = JSGetQueryString('productId');
    var attributeVersionId = JSGetQueryString('attributeVersionId');
    var controller = Ext.create('CGP.product.view.defaultproductpicture.controller.Controller');
    var config = controller.getProductDefaultMediaConfig(productId, attributeVersionId);
    var media = controller.getMediaInfo(productId);
    var defaultMedia = null;
    media.map(function (item) {
        if (item.sortOrder == 0) {
            defaultMedia = item;
        }
    });
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'errorstrickform',
                defaults: {
                    margin: '5 25'
                },
                layout: 'vbox',
                items: [
                    {
                        xtype: 'uxfieldcontainer',
                        width: 450,
                        labelAlign: 'left',
                        fieldLabel: '产品默认媒体图(无策略匹配时)',
                        tipInfo: '当产品的媒体图选定策略没有筛选出媒体图时,该图片作为默认媒体图;即选定策略的结果优先级高于产品默认媒体图',
                        diySetValue: function () {

                        },
                        diyGetValue: function () {

                        },
                        items: [
                            {
                                xtype: 'imagedisplayfield',
                                autoEl: 'div',
                                maxHeight: 150,
                                width: 150,
                                src: defaultMedia ? imageServer + defaultMedia.name : null,
                                hidden: defaultMedia ? false : true,
                                style: 'cursor: pointer',
                                title: i18n.getKey('预览图'),
                                diySetValue: function () {
                                },
                                diyGetValue: function () {
                                },
                            },
                            {
                                xtypr: 'displayField',
                                hidden: defaultMedia ? true : false,
                                value: '<font color="red" style="font-weight: bold">无默认媒体图</font>'
                            }
                        ]
                    },
                    {
                        xtype: 'splitbar',
                        width: '100%'
                    },
                    {
                        xtype: 'fieldcontainer',
                        width: '100%',
                        layout: 'hbox',
                        items: [
                            {
                                xtype: 'displayfield',
                                value: '<font color="red" style="font-weight: bold">!当前无产品媒体图选定策略配置</font>',
                            },
                            {
                                xtype: 'button',
                                text: '创建选定策略',
                                ui: 'default-toolbar-small',
                                margin: '0 25',
                                handler: function (btn) {
                                    JSOpen({
                                        id: 'defaultproductpicture_edit',
                                        url: path + 'partials/product/defaultproductpicture/edit.html' +
                                            '?productId=' + productId +
                                            '&attributeVersionId=' + attributeVersionId,
                                        title: i18n.getKey(`创建_产品媒体图选定策略`),
                                        refresh: true
                                    });
                                }
                            }
                        ]
                    },

                ]
            }
        ]
    });
    page.add();
});
