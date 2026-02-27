/**
 * @author xiu
 * @date 2023/12/8
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.model.mainModel',
    'CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.store.mainStore'
])
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.view.CreateGridPage', {
    extend: 'Ext.ux.ui.GridPage',
    alias: 'widget.createGridPage',
    store: null,
    block: 'randomCardVerifyConfig',
    editPage: 'edit.html',
    i18nblock: i18n.getKey('随机卡图库验证图层配置'),
    initComponent: function () {
        var me = this,
            mvtId = JSGetQueryString('id'),
            mvtCode = JSGetQueryString('code'),
            type = JSGetQueryString('type'),
            productId = JSGetQueryString('productId'),
            productConfigDesignId = JSGetQueryString('productConfigDesignId'),
            controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.controller.Controller');

        me.config = {
            block: me.block,
            tbarCfg: {
                hiddenButtons: ['config', 'export', 'import'],
                btnCreate: {
                    handler: function () {
                        JSOpen({
                            id: 'createRandomCardVerifyConfig',
                            url: path + "partials/product/productconfig/productdesignconfig/randomCardVerifyConfig/" + me.editPage +
                                `?mvtId=${mvtId}` +
                                `&mvtCode=${mvtCode}` +
                                `&type=${type}` +
                                `&productId=${productId}` +
                                `&productConfigDesignId=${productConfigDesignId}`,
                            title: i18n.getKey(`创建_随机卡图库验证图层配置`),
                            refresh: true
                        });
                    }
                },
                btnHelp: {
                    text: '',
                    width: 25,
                    componentCls: "btnOnlyIcon",
                    tooltip: '以MVT的Code作为唯一标识符!'
                }
            },
            gridCfg: {
                store: me.store,
                editActionHandler: function (gridview, rowIndex, colIndex, view, event, record, dom) {
                    var recordId = record.get('_id');

                    JSOpen({
                        id: 'editRandomCardVerifyConfig',
                        url: path + 'partials/product/productconfig/productdesignconfig/randomCardVerifyConfig/edit.html' +
                            `?_id=${recordId}&mvtId=${mvtId}&mvtCode=${mvtCode}&type=${type}&productId=${productId}`,
                        title: i18n.getKey(`修改_随机卡图库验证图层配置(${recordId})`),
                        refresh: true
                    });
                },
                columns: [
                    {
                        text: i18n.getKey('编号'),
                        width: 150,
                        dataIndex: '_id',
                        sortable: true
                    },
                    {
                        xtype: 'imagecolumn',
                        tdCls: 'vertical-middle',
                        dataIndex: 'imagePath',
                        width: 150,
                        text: i18n.getKey('图片'),
                        buildUrl: function (value, metadata, record) {
                            return imageServer + value;
                        },
                        buildPreUrl: function (value, metadata, record) {
                            return imageServer + value + '/100/100';
                        },
                    },
                    {
                        text: i18n.getKey('描述'),
                        width: 300,
                        dataIndex: 'description',
                        sortable: true
                    },
                    {
                        xtype: 'atagcolumn',
                        minWidth: 100,
                        flex: 1,
                        dataIndex: '_id',
                        text: i18n.getKey('执行条件'),
                        getDisplayName: function () {
                            return JSCreateHyperLink('查看');
                        },
                        clickHandler: function (value, metaData, record) {
                            var conditionDTO = record.get('conditionDTO'),
                                data = {
                                    conditionDTO: conditionDTO
                                }

                            controller.createCheckConditionFormWindow(data, null, function (win, formData) {
                                win.close();
                            })
                        }
                    }
                ]
            },
            filterCfg: {
                items: [
                    {
                        xtype: 'numberfield',
                        name: '_id',
                        itemId: '_id',
                        hideTrigger: true,
                        isLike: false,
                        fieldLabel: i18n.getKey('编号'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'description',
                        itemId: 'description',
                        isLike: false,
                        fieldLabel: i18n.getKey('描述'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'materialViewType.code',
                        itemId: 'materialViewType.code',
                        isLike: false,
                        hidden: true,
                        fieldLabel: i18n.getKey('code'),
                        value: mvtCode,
                    },
                ]
            }
        }
        me.callParent();
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
})