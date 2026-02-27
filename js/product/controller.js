Ext.Loader.syncRequire([
    'CGP.language.store.LanguageStore',
    'CGP.common.field.WebsiteCombo',
    'CGP.product.store.StoreConfigStore'
])
Ext.define('CGP.product.controller', {
    managerSkuAttribute: function (id, isSpecialSku, isSku) {
        JSOpen({
            id: 'managerskuattribute',
            url: path + "partials/product/managerskuattribute.html?id=" + id + '&isSpecialSku=' + isSpecialSku + '&isSku=' + isSku,
            title: i18n.getKey('manager') + i18n.getKey('configurable') + i18n.getKey('attribute') + '(' + i18n.getKey('productCode') + ':' + id + ')',
            refresh: true
        });
    },
    /*    managerSkuAttributeConstraint: function (id) {
            JSOpen({
                id: 'managerskuattributeConstraint',
                url: path + "partials/product/managerskuattributeConstraint.html?id=" + id,
                title: i18n.getKey('managerProductAttrConstraint') + '(' + i18n.getKey('id') + ':' + id + ')',
                refresh: true
            });
        },*/
    managerSkuAttributeConstraintVersion2: function (id) {
        JSOpen({
            id: 'managerskuattributeConstraintversion2',
            url: path + "partials/product/managerskuattributeconstraintversion2.html?id=" + id,
            title: i18n.getKey('managerProductAttrConstraint') + i18n.getKey('version') + '2' + '(' + i18n.getKey('id') + ':' + id + ')',
            refresh: true
        });
    },
    modifyProductPackageWin: function (productId, store, filterPackageId, packageData) {
        var me = this;
        Ext.create('CGP.product.view.productpackage.AllPackageWin', {
            productId: productId,
            controller: me,
            filterPackageId: filterPackageId,
            productPackageStore: store,
            filterData: packageData

        }).show();
    },
    modifyProductPackage: function (allPackageWin, packageId) {
        Ext.MessageBox.confirm('提示', '是否为产品添加此部件?', callBack);

        function callBack(id) {
            //var selected = me.getSelectionModel().getSelection();
            if (id === "yes") {
                var requestConfig = {
                    url: adminPath + 'api/products/' + allPackageWin.productId + '/packages',
                    method: 'POST',
                    jsonData: {"packageId": packageId},
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (resp) {
                        allPackageWin.productPackageStore.load();
                        allPackageWin.close();
                    },
                    failure: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                }
                Ext.Ajax.request(requestConfig);
                //store.sync();
            } else {
                close();
            }
        }
    },
    /**
     * @param productId
     * @param productType  SKU or Configurable
     * @param configurableProductId  sku产品的来源
     */
    productConfig: function (productId, productType, configurableProductId, attributeVersionId = '') {
        var controller = this;
        var isLock = JSCheckProductIsLock(productId);
        Ext.Ajax.request({
            url: adminPath + 'api/productConfigs/products/' + productId,
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var response = Ext.JSON.decode(res.responseText);
                var success = response.success;
                var productConfigId = response.data.id;
                if (success == true) {
                    function openProductTab(productId, productConfigId, productType) {
                        JSOpen({
                            id: 'productconfig_' + productId,
                            url: path + "partials/product/productconfig/productconfig.html" +
                                "?productId=" + productId +
                                '&productConfigId=' + productConfigId +
                                '&productType=' + productType +
                                '&isLock=' + isLock +
                                '&attributeVersionId=' + attributeVersionId +
                                '&configurableProductId=' + (configurableProductId ? configurableProductId : ''),
                            title: i18n.getKey('product') + i18n.getKey('config') +
                                '(' + i18n.getKey('productCode') + ':' + productId + ')' +
                                (attributeVersionId ? ('(' + i18n.getKey('属性版本') + ':' + attributeVersionId + ')') : ''),
                            refresh: true
                        });
                    }

                    if (productConfigId != null) {
                        openProductTab(productId, productConfigId, productType)
                    } else {
                        Ext.Msg.confirm('提示', '产品配置为空，是否创建？', callback);

                        function callback(id) {
                            if (id === 'yes') {
                                Ext.Ajax.request({
                                    url: adminPath + 'api/productConfigs/products/' + productId,
                                    method: 'POST',
                                    jsonData: {},
                                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                                    success: function (resp) {
                                        var response = Ext.JSON.decode(resp.responseText);
                                        var success = response.success;
                                        if (success) {
                                            var productConfigId = response.data.id;
                                            openProductTab(productId, productConfigId, productType)
                                        } else {
                                            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                                        }
                                    },
                                    failure: function (resp) {
                                        var response = Ext.JSON.decode(resp.responseText);
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                                    }
                                })
                            } else {
                                window.close();
                            }
                        }
                    }
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        })

    },
    copyProduct: function (record) {
        var type = record.get('type');
        var productId = record.get('id');
        var model = record.get('model');//当为sku产品时不需要
        var websiteId = 11;
        var websiteStore = Ext.StoreManager.lookup('websiteStore');
        var website = (Ext.StoreManager.lookup('websiteStore').findRecord('id', websiteId)).get('name');
        var sku = record.get('sku');//当为可配置产品时不需要
        Ext.create('Ext.window.Window', {
            header: false,
            height: 400,
            width: 600,
            modal: true,
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            bbar: ['->', {
                xtype: 'button',
                text: i18n.getKey('ok'),
                iconCls: 'icon_agree',
                handler: function (view) {
                    var win = view.ownerCt.ownerCt;
                    win.el.mask('创建中...');
                    var afterCopyForm = view.ownerCt.ownerCt.getComponent('afterCopyForm');
                    if (afterCopyForm.isValid()) {
                        var data = afterCopyForm.getValues();
                        Ext.Ajax.request({
                            url: adminPath + 'api/products/' + productId + '/copy',
                            method: 'POST',
                            headers: {
                                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                            },
                            jsonData: data,
                            timeout: 300000,
                            success: function (response) {
                                win.el.unmask();
                                var responseMessage = Ext.JSON.decode(response.responseText);
                                var productId = responseMessage.data.id;
                                if (responseMessage.success) {
                                    Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('成功创建产品：' + productId + '<br>是否查看该产品?'), function (selector) {
                                        if (selector == 'yes') {
                                            JSOpen({
                                                id: 'productpage',
                                                url: path + 'partials/product/product.html?id=' + productId,
                                                title: i18n.getKey('product'),
                                                refresh: true
                                            });
                                        }
                                        win.close();
                                    });
                                } else {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                }
                            },
                            failure: function (response) {
                                win.el.unmask();
                                var responseMessage = Ext.JSON.decode(response.responseText);
                                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                            }
                        });
                    }
                }
            }, {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function (view) {
                    view.ownerCt.ownerCt.close();
                }
            }],
            items: [
                {
                    itemId: 'beforeCopyForm',
                    xtype: 'form',
                    border: false,
                    flex: 1,
                    defaults: {
                        align: 'center',
                        margin: '10 10 10',
                        labelWidth: 60
                    },
                    /*
                     margin: 10,
                     */
                    title: '原产品',
                    items: [
                        {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('type'),
                            value: type
                        },
                        {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('website'),
                            hidden: true,
                            value: website,
                            websiteId: websiteId,
                            itemId: 'websiteId'

                        },
                        {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('model'),
                            value: model,
                            itemId: 'model',
                            disabled: type == 'SKU',
                            hidden: type == 'SKU'
                        },
                        {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('sku'),
                            value: sku,
                            itemId: 'sku',
                            disabled: type != 'SKU',
                            hidden: type != 'SKU'
                        }
                    ]
                },
                {
                    xtype: 'displayfield',
                    padding: 0,
                    margin: '-20 0 0 0 ',
                    border: false,
                    value: '<div style="height:500px; width:1px; border-left:1px gray solid"></div>'
                },
                {
                    xtype: 'form',
                    flex: 1,
                    border: false,
                    itemId: 'afterCopyForm',
                    defaults: {
                        align: 'center',
                        margin: '10 10 10',
                        labelWidth: 60,
                        allowBlank: false,
                        msgTarget: 'side'
                    },
                    title: '生成产品',
                    /*
                     margin: 10,
                     */
                    items: [
                        {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('type'),
                            value: type
                        },
                        {
                            xtype: 'hiddenfield',
                            value: parseInt(productId),
                            name: 'productId'
                        },
                        {
                            xtype: 'websitecombo',
                            name: 'websiteId',
                            itemId: 'websiteId',
                            value: parseInt(websiteId) || 11,
                            hidden: true,
                        },
                        {
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('model'),
                            name: 'model',
                            itemId: 'model',
                            disabled: type == 'SKU',
                            hidden: type == 'SKU',
                            vtype: 'verifyUnique'
                        },
                        {
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('sku'),
                            name: 'sku',
                            itemId: 'sku',
                            disabled: type != 'SKU',
                            hidden: type != 'SKU',
                            vtype: 'verifyUnique'
                        }
                    ]
                }

            ]
        }).show();
    },
    customsElement: function (productId, type, parentConfigProductId, attributeVersionId = '') {
        JSOpen({
            id: 'customsElements',
            url: path + "partials/product/customselement/main.html" +
                "?productId=" + productId +
                "&type=" + type +
                "&attributeVersionId=" + attributeVersionId +
                "&parentConfigProductId=" + parentConfigProductId,
            title: i18n.getKey('customsElements'),
            refresh: true
        });
    },
    /**
     * 打开产品属性双向映射关系编辑panel
     * @param productId
     */
    openAttributeBothwayRegulation: function (productId) {
        JSOpen({
            id: 'bothWayAttributePropertyRelevanceConfig',
            url: path + "partials/product/bothwayattributepropertyrelevanceconfig/main.html?productId=" + productId,
            title: i18n.getKey('bothWayAttributeRegulationConfig') + '(' + i18n.getKey('product') + ':' + productId + ')',
            refresh: true
        });
    },
    /**
     * 打开产品属性双向映射关系编辑panel
     * @param productId
     */
    openAttributeBothwayRegulationV2: function (productId, attributeVersionId = '') {
        JSOpen({
            id: 'bothWayAttributePropertyRelevanceConfig',
            url: path + "partials/product/bothwayattributemapping/main.html" +
                "?productId=" + productId +
                '&attributeVersionId=' + attributeVersionId,
            title: i18n.getKey('bothWayAttributeRegulationConfig') + '(' + i18n.getKey('product') + ':' + productId + ')',
            refresh: true
        });
    },
    openAttributeSingleWayRegulationVersion2: function (productId, attributeVersionId = '') {
        JSOpen({
            id: 'singleWayAttributePropertyRelevanceConfigVersion2',
            url: path + "partials/product/singlewayattributepropertyrelevanceconfigversion2/main.html" +
                "?productId=" + productId +
                '&attributeVersionId=' + attributeVersionId,
            title: i18n.getKey('singleWayAttributeRegulationConfig') + '(' + i18n.getKey('product') + ':' + productId + ')',
            refresh: true
        });
    },
    manageProductProfile: function (productId, attributeVersionId = '') {
        JSOpen({
            id: 'manageProductAttributeProfile',
            url: path + "partials/product/view/productattributeprofile/main.html" +
                "?productId=" + productId +
                '&attributeVersionId=' + (attributeVersionId || ''),
            title: i18n.getKey('productAttributeProfile'),
            refresh: true
        });
    },
    CGPPlaceOrder: function (productId, type) {
        Ext.util.Cookies.set('cgpOrderItemArr', '[]');
        if (type == 'SKU') {
            JSOpen({
                id: 'CGPPlaceOrderpage',
                url: path + "partials/order/cgpplaceorder/cgpplaceorder.html?productId=" + productId + '&type=' + type,
                title: i18n.getKey('后台下单'),
                refresh: true
            })
        } else {
            JSOpen({
                id: 'CGPPlaceOrderpage',
                url: path + "partials/order/cgpplaceorder/cgpplaceordergeneratesku.html?productId=" + productId + '&type=' + type,
                title: i18n.getKey('后台下单'),
                refresh: true
            })
        }
    },
    /**
     * 显示产品锁定操作历史
     */
    showLockHistory: function (productId) {
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            width: 500,
            height: 450,
            title: i18n.getKey('productLockHistory'),
            layout: 'fit',
            items: [
                {
                    xtype: 'grid',
                    store: Ext.create('CGP.product.store.ProductLockHistoryStore', {
                        productId: productId
                    }),
                    columns: [
                        {
                            xtype: 'rownumberer'
                        },
                        {
                            dataIndex: 'userId',
                            flex: 1,
                            text: i18n.getKey('customer') + i18n.getKey('id'),
                            xtype: 'componentcolumn',
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip="查看用户"';
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>' + value + '</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                JSOpen({
                                                    id: 'customerpage',
                                                    url: path + 'partials/customer/customer.html?id=' + value,
                                                    title: i18n.getKey('customer'),
                                                    refresh: true
                                                })
                                            });
                                        }
                                    }
                                };
                            }
                        },
                        {
                            dataIndex: 'operatorDate',
                            flex: 1,
                            text: i18n.getKey('operatorDate'),
                            renderer: function (value, metadata, record) {
                                metadata.style = "color: gray";
                                value = Ext.Date.format(value, 'Y/m/d H:i');
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return '<div style="white-space:normal;">' + value + '</div>';
                            }
                        },
                        {
                            dataIndex: 'lockStatus',
                            flex: 1,
                            text: i18n.getKey('lockStatus')
                        },
                    ]
                }
            ]
        });
        win.show();
    },
    /**
     * 设置区域计价规则
     */
    setAreaAmountRule: function (productId, attributeVersionId = '') {
        var areaAmountRuleStore = Ext.create('CGP.areaamountrule.store.AreaAmountRuleStore', {});
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            title: i18n.getKey('areaAmountRule'),
            layout: 'fit',
            items: [
                {
                    xtype: 'errorstrickform',
                    defaults: {
                        margin: '5 25 10 25'
                    },
                    items: [
                        {
                            xtype: 'hiddenfield',
                            value: productId,
                            name: 'product',
                            itemId: 'product',
                            diyGetValue: function () {
                                var me = this;
                                return {
                                    type: 'configurable',
                                    clazz: "com.qpp.cgp.domain.product.ConfigurableProduct",
                                    id: me.getValue()
                                };
                            },
                            diySetValue: function (data) {
                                var me = this;
                                if (data) {
                                    me.setValue(data.id);
                                }
                            }
                        },
                        {
                            xtype: 'hiddenfield',
                            name: 'clazz',
                            itemId: 'clazz',
                            clazz: "com.qpp.cgp.domain.adjust.ProductOfAdjustAmount"
                        },
                        {
                            xtype: 'hiddenfield',
                            name: '_id',
                            itemId: '_id',
                        },
                        {
                            xtype: 'gridcombo',
                            name: 'adjust',
                            itemId: 'adjust',
                            editable: false,
                            fieldLabel: i18n.getKey('areaAmountRule'),
                            multiSelect: false,
                            displayField: 'name',
                            valueField: '_id',
                            store: areaAmountRuleStore,
                            matchFieldWidth: false,
                            filterCfg: {
                                height: 80,
                                layout: {
                                    type: 'column',
                                    columns: 2
                                },
                                fieldDefaults: {
                                    width: 200,
                                    style: 'margin-left:20px; margin-top : 5px;',
                                    labelWidth: 50
                                },
                                items: [
                                    {
                                        id: 'idSearchField',
                                        name: '_id',
                                        xtype: 'textfield',
                                        hideTrigger: true,
                                        isLike: false,
                                        fieldLabel: i18n.getKey('id'),
                                        itemId: 'id'
                                    }, {
                                        name: 'name',
                                        xtype: 'textfield',
                                        hideTrigger: true,
                                        fieldLabel: i18n.getKey('name'),
                                        itemId: 'name'
                                    }, {
                                        name: 'description',
                                        xtype: 'textfield',
                                        hideTrigger: true,
                                        fieldLabel: i18n.getKey('description'),
                                        itemId: 'description'
                                    }
                                ]
                            },
                            gridCfg: {
                                width: 500,
                                height: 400,
                                columns: [
                                    {
                                        text: i18n.getKey('id'),
                                        dataIndex: '_id',
                                        itemId: 'builderId',
                                        xtype: 'componentcolumn',
                                        renderer: function (value, metadata, record) {
                                            metadata.tdAttr = 'data-qtip=查看Builder';
                                            return {
                                                xtype: 'displayfield',
                                                value: '<a href="#")>' + value + '</a>',
                                                listeners: {
                                                    render: function (display) {
                                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                        ela.on("click", function () {
                                                            JSOpen({
                                                                id: 'areaAmountRule',
                                                                url: path + 'partials/areaamountrule/main.html?_id=' + value,
                                                                title: i18n.getKey('areaAmountRule'),
                                                                refresh: true
                                                            });

                                                        });
                                                    }
                                                }
                                            };
                                        }
                                    },
                                    {
                                        dataIndex: 'name',
                                        text: i18n.getKey('name')
                                    },
                                    {
                                        dataIndex: 'description',
                                        flex: 1,
                                        text: i18n.getKey('description')
                                    },
                                ],
                                bbar: {
                                    xtype: 'pagingtoolbar',
                                    store: areaAmountRuleStore
                                },
                                listeners: {
                                    beforeselect: function (rowMode, record, rowIndex) {
                                        var isAllow = true;
                                        for (var i = 0; i < event.path.length; i++) {
                                            var item = event.path[i];
                                            var tagName = item.tagName;
                                            if (tagName == 'HTML') {
                                                break;
                                            }
                                            var clazz = item.getAttribute('class');
                                            if (clazz && clazz.indexOf('x-grid-cell-builderId') != -1) {
                                                isAllow = false;
                                                break;
                                            }
                                        }
                                        return isAllow;
                                    },
                                }
                            },
                            haveReset: true,
                            diySetValue: function (data) {
                                var me = this;
                                if (data) {
                                    me.setInitialValue([data._id])
                                }
                            }
                        }
                    ]
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var form = win.items.items[0];
                        var url = adminPath + 'api/productofadjustamount';
                        var data = form.getValue();
                        var method = 'POST';
                        if (data._id) {
                            url = adminPath + 'api/productofadjustamount' + '/' + data._id;
                            method = 'PUT';
                        }
                        JSAjaxRequest(url, method, false, data, null);
                    }
                }
            },
            listeners: {
                afterrender: function () {
                    var me = this;
                    var form = me.items.items[0];
                    var url = adminPath + 'api/productofadjustamount?page=1&limit=25&filter=[{"name":"product.id","value":' + productId + ',"type":"number"}]';
                    JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
                        var responseText = Ext.JSON.decode(response.responseText);
                        if (success && responseText.data.content && responseText.data.content.length > 0) {
                            form.setValue(responseText.data.content[0]);
                        }
                    });
                }
            }
        });
        win.show();
    },
    manageAttributeVersion: function (productId, mainCategoryId) {
        JSOpen({
            id: 'manageAttributeVersion',
            url: path + "partials/productattributeversion/main.html" +
                "?productId=" + productId +
                '&mainCategoryId=' + mainCategoryId,
            title: i18n.getKey('属性版本'),
            refresh: true
        });
    },


    //查询
    getQuery: function (url, otherConfig) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false, otherConfig);
        return data;
    },

    //删除
    deleteQuery: function (url, callBack, otherConfig) {
        JSAjaxRequest(url, 'DELETE', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callBack && callBack();
                }
            }
        }, true, otherConfig)
    },

    //异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, hideMsg, otherConfig) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, otherConfig);
    },

    getAttributeProfileData: function (productId, versionedAttributeId) {
        var controller = this,
            filterParams = [
                {
                    name: 'productId',
                    value: productId,
                    type: 'number'
                }
            ];

        if (versionedAttributeId) {
            filterParams.push({
                "value": versionedAttributeId,
                "type": "number",
                "name": "versionedAttribute._id"
            })
        }

        var url = adminPath + 'api/attributeProfile?page=1&limit=10000&filter=' + Ext.JSON.encode(filterParams),
            queryData = controller.getQuery(url);

        return queryData;
    },

    extractUniqueAttributes: function (data) {
        const result = [];
        const attributeMap = new Map();

        data.forEach(item => {
            const {name: profileName, _id: profileId} = item;

            item?.groups?.forEach(group => {
                const {name: groupName, _id: groupId} = group;

                group?.attributes?.forEach(attr => {
                    if (!attr?.attribute) return;

                    const attrId = attr.id;
                    const attribute = attr.attribute;

                    if (!attributeMap.has(attrId)) {
                        attribute.profiles = [{
                            _id: profileId,
                            profileName: profileName,
                            groups: [{
                                _id: groupId,
                                groupName: groupName
                            }]
                        }];
                        attributeMap.set(attrId, attribute);
                    } else {
                        const existingAttr = attributeMap.get(attrId);
                        const profileIndex = existingAttr.profiles.findIndex(
                            p => p._id === profileId
                        );

                        if (profileIndex === -1) {
                            existingAttr.profiles.push({
                                _id: profileId,
                                profileName: profileName,
                                groups: [{
                                    _id: groupId,
                                    groupName: groupName
                                }]
                            });
                        } else {
                            const groupExists = existingAttr.profiles[profileIndex]
                                .groups.some(g => g._id === groupId);

                            if (!groupExists) {
                                existingAttr.profiles[profileIndex].groups.push({
                                    _id: groupId,
                                    groupName: groupName
                                });
                            }
                        }
                    }
                });
            });
        });

        return Array.from(attributeMap.values());
    },

    // 更新配置数据
    upDataStoreConfigDataHandler: function (productId, clazz, type, id, postData, callBack) {
        var controller = this,
            isEdit = !!id,
            serverAim = `api/cms/product/property-configs`,
            suffix = isEdit ? `/${id}` : '',
            url = adminPath + `${serverAim}${suffix}`;

        postData['clazz'] = 'com.qpp.cgp.domain.cms.CMSProductPropertyOfProduct';
        postData['product'] = {
            id: productId,
            type: type,
            clazz: clazz
        };
        controller.asyncEditQuery(url, postData, isEdit, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    const data = responseText.data;
                    callBack && callBack(data);
                }
            }
        })
    },

    // 删除配置数据
    deleteStoreConfigDataHandler: function (id, callBack) {
        var controller = this,
            url = adminPath + `api/cms/product/property-configs/${id}`;

        Ext.Msg.confirm('提示', '确定删除？', function (selector) {
            if (selector === 'yes') {
                controller.deleteQuery(url, callBack);
            }
        });
    },

    getFilterOptionsArr: function (data, needFilterId) {
        var result = [];

        data.forEach(item => {
            if (!needFilterId.includes(item['id'])) {
                result.push(item)
            }
        })

        return result;
    },

    getProductAttributeStoreMemoryData: function (productId) {
        var controller = this,
            url = adminPath + 'api/cms/product/property-configs?page=1&limit=25&filter=' + Ext.JSON.encode([
                {
                    "name": "product.id",
                    "type": "number",
                    "value": productId
                },
            ]),
            queryData = controller.getQuery(url);

        return queryData
    },

    getFilterAttributeData: function (data, needFilterId) {
        var result = [];

        data.forEach(item => {
            if (!needFilterId.includes(item['id'])) {
                result.push(item)
            }
        })

        return result;
    },

    getFilteredValues: function (filters, data) {
        return data.filter(item => {
            return filters.every(filter => {
                const {name, value, type, operator = 'exactMatch'} = filter;

                // 获取嵌套属性值
                const props = name.split('.');
                let current = item;
                for (const prop of props) {
                    if (!current || typeof current !== 'object') return false;
                    current = current[prop];
                    if (current === undefined) return false;
                }

                // 类型检查
                if (type && typeof current !== type) return false;

                // 处理模糊查询语法
                if (typeof value === 'string' && value.startsWith('%') && value.endsWith('%')) {
                    const searchText = value.slice(1, -1);
                    return String(current).includes(searchText);
                }

                // 值匹配逻辑
                switch (operator) {
                    case 'exactMatch':
                        return current === value;
                    case 'contains':
                        return String(current).includes(String(value));
                    case 'startsWith':
                        return String(current).startsWith(String(value));
                    case 'endsWith':
                        return String(current).endsWith(String(value));
                    default:
                        return current == value;
                }
            });
        });
    },
    
    // 属性组件配置
    createAttributeCompConfigFormWindow: function (productId, clazz, type, data, callBack) {
        var controller = this,
            productAttributeStoreMemory = Ext.create('CGP.product.store.StoreConfigStore', {
                params: {
                    filter: Ext.JSON.encode([
                        {
                            "name": "product.id",
                            "type": "number",
                            "value": productId
                        },
                    ])
                }
            }),
            optionsStore = Ext.create('Ext.data.Store', {
                fields: [
                    {
                        name: 'optionId',
                        type: 'string'
                    },
                    {
                        name: 'displayName',
                        type: 'string'
                    },
                    {
                        name: 'imageUrl',
                        type: 'string'
                    },
                    {
                        name: 'shortDesc',
                        type: 'string'
                    },
                    {
                        name: 'sortOrder',
                        type: 'number'
                    }
                ],
                proxy: {
                    type: 'memory'
                },
                autoLoad: true,
                data: []
            }),
            attributeProfile = controller.getAttributeProfileData(productId),
            attributeGatherArr = controller.extractUniqueAttributes(attributeProfile),
            attributeOptionsStore = Ext.create('Ext.data.Store', {
                fields: [
                    {
                        name: 'id',
                        type: 'number'
                    },
                    {
                        name: 'name',
                        type: 'string'
                    },
                    {
                        name: 'value',
                        type: 'string'
                    },
                    {
                        name: 'displayValue',
                        type: 'string'
                    },
                    {
                        name: 'sortOrder',
                        type: 'number'
                    }
                ],
                sorters: [{
                    property: 'sortOrder',
                    direction: 'ASC'
                }],
                pageSize: 10000,
                proxy: {
                    type: 'pagingmemory'
                },
                autoLoad: true,
                data: []
            }),
            productAttributeStore = Ext.create('CGP.product.store.productAttributeStore', {
                productId: null,
                data: attributeGatherArr || []
            });

        
        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('属性组件配置'),
            width: 1200,
            height: 500,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        allowBank: true
                    },
                    layout: 'fit',
                    diyGetValue: function () {
                        var me = this,
                            result = null,
                            items = me.items.items;
                        items.forEach(item => {
                            result = item.diyGetValue ? item.diyGetValue() : item.getValue()
                        })
                        return result;
                    },
                    diySetValue: function (data) {
                        var me = this,
                            items = me.items.items;
                        items.forEach(item => {
                            var {name} = item;
                            item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name])
                        })
                    },
                    items: [
                        {
                            xtype: 'gridfieldwithcrudv2',
                            name: 'properties',
                            itemId: 'properties',
                            allowBlank: true,
                            productAttributeStore: productAttributeStore,
                            gridConfig: {
                                store: productAttributeStoreMemory,
                                layout: 'fit',
                                deleteHandler: function (view, rowIndex, colIndex, icon, event, record) {
                                    var id = record.get('_id'),
                                        grid = view.ownerCt;

                                    controller.deleteStoreConfigDataHandler(id, function () {
                                        grid.store.load();
                                    })
                                },
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        tdCls: 'vertical-middle',
                                    },
                                    {
                                        text: i18n.getKey('属性名称'),
                                        width: 150,
                                        dataIndex: 'attribute',
                                        isLike: false,
                                        xtype: 'atagcolumn',
                                        getDisplayName: function (value, mateData, record) {
                                            var me = this;
                                            var items = [
                                                {
                                                    title: i18n.getKey('id'),
                                                    value: '<a href="#">' + value.id + '</a>'
                                                },
                                                {
                                                    title: i18n.getKey('name'),
                                                    value: value.name
                                                },
                                                {
                                                    title: i18n.getKey('值输入方式'),
                                                    value: value.selectType == 'MULTI' ? '多选' : '单选'
                                                }
                                            ]
                                            return JSCreateHTMLTable(items);
                                        },
                                        clickHandler: function (value) {
                                            JSOpen({
                                                id: 'attributepage',
                                                url: path + 'partials/attribute/attribute.html?attributeId=' + value.id,
                                                title: i18n.getKey('attribute'),
                                                refresh: true
                                            });
                                        }
                                    },
                                    {
                                        text: i18n.getKey('所属profile'),
                                        dataIndex: 'componentType',
                                        width: 100,
                                        renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
                                            var attributeId = record.get('attribute')?.id;
                                            var attributeRecord = productAttributeStore?.findRecord('id', attributeId);
                                            var profiles = attributeRecord?.raw?.profiles;
                                            var data = profiles?.map(function (item) {
                                                return item.profileName;
                                            })
                                            return data ? JSAutoWordWrapStr(data?.toString()) : ''
                                        }
                                    },
                                    {
                                        text: i18n.getKey('component') + i18n.getKey('type'),
                                        dataIndex: 'componentType',
                                        width: 70
                                    },
                                    {
                                        text: i18n.getKey('属性简述'),
                                        dataIndex: 'shortDesc',
                                        width: 150,
                                        renderer: function (value, metaData, record) {
                                            metaData.tdAttr = 'data-qtip="' + value + '"';
                                            return value;
                                        }
                                    },
                                    {
                                        text: i18n.getKey('属性名称别名'),
                                        dataIndex: 'nickName',
                                        width: 120,
                                        renderer: function (value, metaData, record) {
                                            metaData.tdAttr = 'data-qtip="' + value + '"';
                                            return value;
                                        }
                                    },
                                    {
                                        text: i18n.getKey('提示信息'),
                                        dataIndex: 'guideUrl',
                                        flex: 1,
                                        renderer: function (value, metaData, record) {
                                            var items = [];
                                            var guidName = record.get('guideName');
                                            if (guidName) {
                                                items.push({
                                                    title: i18n.getKey('提示按钮名称'),
                                                    value: guidName
                                                })
                                            }
                                            if (value) {
                                                items.push({
                                                    title: i18n.getKey('提示信息跳转地址'),
                                                    value: value
                                                })
                                            }
                                            return JSAutoWordWrapStr(JSCreateHTMLTable(items));
                                        }
                                    },
                                ]
                            },
                            winConfig: {
                                // 这里管编辑
                                setValueHandler: function (data) {
                                    var win = this,
                                        form = win.getComponent('form'),
                                        createOrEdit = win.createOrEdit,
                                        productAttributeStoreMemoryData = controller.getProductAttributeStoreMemoryData(productId),
                                        selectAttributeId = data?.attribute?.id,
                                        needFilterId = productAttributeStoreMemoryData?.map(item => {
                                            if (selectAttributeId !== item?.attribute?.id){
                                                return item?.attribute?.id;
                                            }
                                        }),
                                        storeData = JSON.parse(JSON.stringify(attributeGatherArr)),
                                        result = controller.getFilterAttributeData(storeData, needFilterId)

                                    productAttributeStore.proxy.data = result;
                                    productAttributeStore.load();
                                    form.setValue(data);
                                },
                                formConfig: {
                                    saveHandler: function (btn) {
                                        var form = btn.ownerCt.ownerCt;
                                        var win = form.ownerCt;
                                        if (form.isValid()) {
                                            var data = form.getValue(),
                                                id = data?._id;

                                            controller.upDataStoreConfigDataHandler(productId, clazz, type, id, data, function (result) {
                                                win.outGrid.store.load();
                                                win.close();
                                            })
                                        }
                                    },
                                    defaults: {
                                        msgTarget: 'none',
                                        margin: '10 25',
                                        width: 450,
                                        labelWidth: 120,
                                    },
                                    items: [
                                        {
                                            xtype: 'numberfield',
                                            hidden: true,
                                            name: '_id',
                                            itemId: '_id',
                                            allowBlank: true,
                                            fieldLabel: i18n.getKey('id'),
                                        },
                                        {
                                            xtype: 'gridcombo',
                                            itemId: 'attribute',
                                            name: 'attribute',
                                            fieldLabel: i18n.getKey('属性名称'),
                                            tipInfo: '属性选择范围是对应产品下的profile分组内的所有可配置属性,取并集!',
                                            allowBlank: false,
                                            editable: false,
                                            matchFieldWidth: false,
                                            multiSelect: false,
                                            displayField: 'name',
                                            valueField: 'id',
                                            lastQuery: '',
                                            gotoConfigHandler: function (event) {
                                                var me = this;
                                                var attributeId = this.getSubmitValue()[0];
                                                if (attributeId) {
                                                    JSOpen({
                                                        id: 'attributepage',
                                                        url: path + 'partials/attribute/attribute.html?attributeId=' + attributeId,
                                                        title: i18n.getKey('attribute'),
                                                        refresh: true
                                                    });
                                                }
                                            },
                                            setOptionsConfigVisible: function (isVisible) {
                                                var me = this,
                                                    form = me.ownerCt,
                                                    optionsComp = form.getComponent('options'),
                                                    grid = optionsComp?._grid;

                                                if (grid){
                                                    grid.store.proxy.data = [];
                                                    grid.store.load();
                                                }

                                                optionsComp.setVisible(isVisible);
                                            },
                                            diySetValue: function (data) {
                                                if (data) {
                                                    var me = this,
                                                        storeData = me.store.proxy.data;

                                                    storeData.forEach(item => {
                                                        if (+item['id'] === +data['id']) {
                                                            me.setValue(item);
                                                        }
                                                    })
                                                }
                                            },
                                            store: productAttributeStore,
                                            filterCfg: {
                                                mixHeight: 60,
                                                searchActionHandler: function (btn) { //重写本地查询
                                                    var me = this,
                                                        form = me.ownerCt.ownerCt,
                                                        grid = form.ownerCt,
                                                        store = grid.store,
                                                        filterData = form.getQuery()

                                                    if (filterData.length) {
                                                        store.proxy.data = controller.getFilteredValues(filterData, attributeGatherArr);
                                                    } else {
                                                        store.proxy.data = attributeGatherArr;
                                                    }
                                                    store.load();
                                                },
                                                layout: {
                                                    type: 'table',
                                                    columns: 3
                                                },
                                                defaults: {
                                                    isLike: false
                                                },
                                                items: [
                                                    {
                                                        xtype: 'numberfield',
                                                        name: 'id',
                                                        itemId: 'id',
                                                        hideTrigger: true,
                                                        fieldLabel: i18n.getKey('id'),
                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        name: 'name',
                                                        itemId: 'name',
                                                        fieldLabel: i18n.getKey('name'),
                                                    },
                                                    {
                                                        xtype: 'combo',
                                                        name: 'valueType',
                                                        itemId: 'valueType',
                                                        fieldLabel: i18n.getKey('值类型'),
                                                        editable: false,
                                                        haveReset: true,
                                                        valueField: 'value',
                                                        displayField: 'display',
                                                        store: Ext.create('Ext.data.Store', {
                                                            fields: [
                                                                'value', 'display'
                                                            ],
                                                            data: [
                                                                {
                                                                    value: 'String',
                                                                    display: 'String'
                                                                }, {
                                                                    value: 'Number',
                                                                    display: 'Number'
                                                                }, {
                                                                    value: 'Boolean',
                                                                    display: 'Boolean'
                                                                }
                                                            ]
                                                        }),
                                                    },
                                                ]
                                            },
                                            gridCfg: {
                                                store: productAttributeStore,
                                                height: 400,
                                                width: 1000,
                                                autoScroll: true,
                                                selType: 'rowmodel',
                                                columns: [
                                                    {
                                                        text: i18n.getKey('id'),
                                                        width: 100,
                                                        dataIndex: 'id',
                                                        itemId: 'id',
                                                        sortable: true
                                                    },
                                                    {
                                                        text: i18n.getKey('name'),
                                                        dataIndex: 'name',
                                                        width: 165,
                                                        itemId: 'name',
                                                        sortable: true
                                                    },
                                                    {
                                                        text: i18n.getKey('所属profile'),
                                                        dataIndex: 'componentType',
                                                        renderer: function (value, metaData, record) {
                                                            var profiles = record.raw.profiles;
                                                            var data = profiles.map(function (item) {
                                                                return item.profileName;
                                                            })
                                                            return JSAutoWordWrapStr(data.toString())
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('valueType'),
                                                        dataIndex: 'valueType',
                                                        width: 120,
                                                        itemId: 'valueType',
                                                        sortable: true
                                                    },
                                                    {
                                                        text: i18n.getKey('值输入方式'),
                                                        dataIndex: 'selectType',
                                                        width: 120,
                                                        itemId: 'selectType',
                                                        sortable: true,
                                                        renderer: function (value, mate, record) {
                                                            if (value == 'NON') {
                                                                return '手动输入';
                                                            } else if (value == 'MULTI') {
                                                                return '多选';
                                                            } else {
                                                                return '单选';
                                                            }
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('options'),
                                                        dataIndex: 'options',
                                                        flex: 1,
                                                        xtype: 'uxarraycolumnv2',
                                                        itemId: 'options',
                                                        sortable: false,
                                                        maxLineCount: 5,
                                                        lineNumber: 2,
                                                        minWidth: 200,
                                                        showContext: function (id, title) {//自定义展示多数据时的方式
                                                            var store = window.store;
                                                            var record = store.findRecord('id', id);
                                                            var data = [];
                                                            for (var i = 0; i < record.get('options').length; i++) {
                                                                data.push({
                                                                    option: record.get('options')[i].name
                                                                });
                                                            }
                                                            var win = Ext.create('Ext.window.Window', {
                                                                title: i18n.getKey('check') + i18n.getKey('options'),
                                                                height: 250,
                                                                width: 350,
                                                                layout: 'fit',
                                                                model: true,
                                                                items: {
                                                                    xtype: 'grid',
                                                                    border: false,
                                                                    autoScroll: true,
                                                                    columns: [
                                                                        {
                                                                            width: 50,
                                                                            sortable: false,
                                                                            xtype: 'rownumberer'
                                                                        },
                                                                        {
                                                                            flex: 1,
                                                                            text: i18n.getKey('options'),
                                                                            dataIndex: 'option',
                                                                            sortable: false,
                                                                            menuDisabled: true,
                                                                            renderer: function (value) {
                                                                                return value;
                                                                            }
                                                                        }

                                                                    ],
                                                                    store: Ext.create('Ext.data.Store', {
                                                                        fields: [
                                                                            {name: 'option', type: 'string'}
                                                                        ],
                                                                        data: data
                                                                    })
                                                                }
                                                            }).show();
                                                        },
                                                        renderer: function (v, record) {
                                                            if (record.get('valueType') == 'Color') {
                                                                var colorName = v['name'];
                                                                var color = v['value'];
                                                                var colorBlock = new Ext.Template('<a class=colorpick style="background-color:{color}"></a>').apply({
                                                                    color: color
                                                                });
                                                                return colorName + colorBlock;
                                                            }
                                                            return v['name'];
                                                        }
                                                    }
                                                ],
                                            },
                                            listeners: {
                                                change: function (field, newValue, oldValue) {
                                                    var componentType = field.ownerCt.getComponent('componentType');
                                                    var data = field.getArrayValue();

                                                    if (newValue && data) {
                                                        var recordId = data.id,
                                                            selectType = data.selectType,
                                                            isVisible = ['SINGLE', 'MULTI'].includes(selectType),
                                                            rawData = field.store.proxy.reader.rawData,
                                                            completeData = null;

                                                        rawData.map(function (item) {
                                                            if (item.id == recordId) {
                                                                completeData = item;
                                                            }
                                                        });
                                                        if (completeData) {
                                                            var selectType = completeData.selectType;
                                                            componentType.setDisabled(false);
                                                            var componentTypeArr = componentType.valueTypeMap[selectType]?.map(function (item) {
                                                                return {
                                                                    value: item,
                                                                    display: item
                                                                };
                                                            });
                                                            componentType.store.proxy.data = componentTypeArr;
                                                            componentType.store.load();
                                                            componentType.setValue();
                                                        } else {
                                                            console.log('找不到改属性')
                                                        }
                                                    } else {
                                                        componentType.setDisabled(true);
                                                    }
                                                    console.log(data)
                                                    field.setOptionsConfigVisible(isVisible);
                                                },
                                                expand: function () {
                                                    //已经添加了的属性列表
                                                    var excludeIds = [];
                                                    var win = this.ownerCt.ownerCt;
                                                    var data = win.outGrid.store.proxy.data;
                                                    data?.map(function (item) {
                                                        excludeIds.push(item.attribute.id);
                                                    });
                                                    if (win.record) {
                                                        var currentId = win.record.raw.attribute.id;
                                                        excludeIds.splice(excludeIds.indexOf(currentId), 1);
                                                    }
                                                    this.store.clearFilter();
                                                    this.store.load();
                                                    this.store.filter(function (item) {
                                                        return !Ext.Array.contains(excludeIds, item.getId());
                                                    });

                                                }
                                            }
                                        },
                                        {
                                            xtype: 'combo',
                                            name: 'componentType',
                                            editable: false,
                                            fieldLabel: i18n.getKey('component') + i18n.getKey('type'),
                                            tipInfo: '选择产品页展示属性内容的组件框架类型!',
                                            itemId: 'componentType',
                                            displayField: 'display',
                                            disabled: true,
                                            valueField: 'value',
                                            valueTypeMap: {
                                                "SINGLE": [
                                                    'Chip', 'Select', 'Radio'
                                                ],
                                                'MULTI': [
                                                    'Chip', 'Select', 'CheckBox'
                                                ],
                                                'NON': [
                                                    'Input', 'Slider'
                                                ]
                                            },
                                            store: {
                                                fields: ['display', 'value'],
                                                data: [],
                                                proxy: {
                                                    type: 'memory'
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: i18n.getKey('提示按钮名称'),
                                            itemId: 'guideName',
                                            name: 'guideName',
                                            allowBlank: true,
                                        },
                                        {
                                            xtype: 'fileuploadv2',
                                            fieldLabel: i18n.getKey('提示信息跳转地址'),
                                            itemId: 'guideUrl',
                                            name: 'guideUrl',
                                            UpFieldLabel: i18n.getKey('image'),
                                            allowBlank: true,
                                            isShowImage: true,        //是否显示预览图
                                            imageSize: 50,            //预览图大小 width and height 也控制输入框大小
                                            valueUrlType: 'part',   //完整路径 full, 部分路径 part, 文件信息 object
                                        },
                                        {
                                            xtype: 'textarea',
                                            fieldLabel: i18n.getKey('属性简述'),
                                            allowBlank: true,
                                            itemId: 'shortDesc',
                                            name: 'shortDesc',
                                            height: 50,
                                        },
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: i18n.getKey('属性名称别名'),
                                            allowBlank: true,
                                            itemId: 'nickName',
                                            name: 'nickName',
                                            tipInfo: '在产品页中,将默认使用属性名称,若配置别名将优先使用别名!',
                                        },
                                        {
                                            xtype: 'gridfieldwithcrudv2',
                                            name: 'options',
                                            itemId: 'options',
                                            fieldLabel: i18n.getKey('属性选项值配置'),
                                            allowBlank: true,
                                            width: 800,
                                            hidden: true,
                                            gridConfig: {
                                                tbar: {
                                                    hiddenButtons: ['read', 'clear', 'config', 'help', 'export', 'import'],
                                                    btnDelete: {
                                                        xtype: 'displayfield',
                                                        width: 200,
                                                        value: '选中行号拖拽调整选项顺序',
                                                        fieldStyle: {
                                                            color: 'red'
                                                        },
                                                    }
                                                },
                                                store: optionsStore,
                                                maxHeight: 300,
                                                layout: 'fit',
                                                viewConfig: {
                                                    enableTextSelection: true,
                                                    listeners: {
                                                        drop: function (node, Object, overModel, dropPosition, eOpts) {
                                                            var view = this;
                                                            this.store.suspendAutoSync();//挂起数据同步
                                                            view.ownerCt.suspendLayouts();
                                                            view.store.suspendEvents(true);//挂起事件粗触发，false表示丢弃事件，true表示阻塞事件队列*/
                                                            var data = this.store.data.items;
                                                            for (var i = 0; i < data.length; i++) {
                                                                data[i].index = i;
                                                                data[i].set('sortOrder', i);
                                                            }
                                                            this.store.sync({
                                                                callback: function () {
                                                                    view.store.resumeEvents();//恢复事件触发
                                                                    view.ownerCt.resumeLayouts();
                                                                }
                                                            });//同步数据
                                                        }
                                                    },
                                                    plugins: {
                                                        ptype: 'gridviewdragdrop',
                                                        dragText: 'Drag and drop to reorganize',
                                                    }
                                                },
                                                columns: [
                                                    {
                                                        xtype: 'rownumberer',
                                                        tdCls: 'vertical-middle',
                                                        align: 'center',
                                                        width: 60
                                                    },
                                                    {
                                                        text: i18n.getKey('选项编号'),
                                                        dataIndex: 'optionId',
                                                        width: 150,
                                                        renderer: function (value, metaData, record) {
                                                            metaData.tdAttr = 'data-qtip="' + value + '"';
                                                            return value;
                                                        }
                                                    },
                                                    {
                                                        xtype: 'imagecolumn',
                                                        text: i18n.getKey('图片'),
                                                        dataIndex: 'imageUrl',
                                                        width: 150,
                                                        buildUrl: function (value) {
                                                            var imgSize = '/100/100/png?' + Math.random();
                                                            return (imageServer + value + imgSize);
                                                        },
                                                        buildPreUrl: function (value) {
                                                            return (imageServer + value);
                                                        },
                                                        buildTitle: function (value, metadata, record) {
                                                            return `预览图`;
                                                        },
                                                    },
                                                    {
                                                        text: i18n.getKey('选项简述'),
                                                        dataIndex: 'shortDesc',
                                                        width: 150,
                                                        renderer: function (value, metaData, record) {
                                                            metaData.tdAttr = 'data-qtip="' + value + '"';
                                                            return value;
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('显示名称'),
                                                        dataIndex: 'displayName',
                                                        flex: 1,
                                                        renderer: function (value, metaData, record) {
                                                            metaData.tdAttr = 'data-qtip="' + value + '"';
                                                            return value;
                                                        }
                                                    },
                                                ]
                                            },
                                            winConfig: {
                                                formConfig: {
                                                    height: 300,
                                                    width: 600,
                                                    defaults: {
                                                        msgTarget: 'none',
                                                        margin: '10 25',
                                                        width: 450,
                                                        labelWidth: 120,
                                                        allowBlank: true
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'gridcombo',
                                                            fieldLabel: i18n.getKey('选项名称'),
                                                            name: 'optionId',
                                                            itemId: 'optionId',
                                                            valueField: 'id',
                                                            displayField: 'name',
                                                            allowBlank: false,
                                                            editable: false,
                                                            matchFieldWidth: false,
                                                            multiSelect: false,
                                                            store: attributeOptionsStore,
                                                            diyGetValue: function () {
                                                                var me = this,
                                                                    data = me.getArrayValue();

                                                                return data['id'];
                                                            },
                                                            diySetValue: function (data) {
                                                                JSSetLoading(true);
                                                                setTimeout(() => {
                                                                    if (data) {
                                                                        var me = this,
                                                                            storeData = me.store.proxy.data;

                                                                        storeData.forEach(item => {
                                                                            if (item['id'] === +data) {
                                                                                me.setValue(item);
                                                                            }
                                                                        })
                                                                    }
                                                                    JSSetLoading(false);
                                                                }, 1000)
                                                            },
                                                            gridCfg: {
                                                                store: attributeOptionsStore,
                                                                height: 300,
                                                                width: 600,
                                                                autoScroll: true,
                                                                selType: 'rowmodel',
                                                                columns: [
                                                                    {
                                                                        text: i18n.getKey('id'),
                                                                        dataIndex: 'id',
                                                                        itemId: 'id',
                                                                        sortable: true,
                                                                        width: 120
                                                                    },
                                                                    {
                                                                        text: i18n.getKey('name'),
                                                                        dataIndex: 'name',
                                                                        itemId: 'name',
                                                                        sortable: true,
                                                                        flex: 1,
                                                                    },
                                                                    {
                                                                        text: i18n.getKey('value'),
                                                                        dataIndex: 'value',
                                                                        itemId: 'value',
                                                                        sortable: true,
                                                                        flex: 1,
                                                                    },
                                                                ],
                                                            },
                                                        },
                                                        {
                                                            xtype: 'numberfield',
                                                            name: 'sortOrder',
                                                            itemId: 'sortOrder',
                                                            hidden: true,
                                                            fieldLabel: i18n.getKey('排序'),
                                                            value: 999
                                                        },
                                                        {
                                                            xtype: 'textarea',
                                                            name: 'displayName',
                                                            itemId: 'displayName',
                                                            allowBlank: false,
                                                            fieldLabel: i18n.getKey('显示值'),
                                                            height: 50
                                                        },
                                                        {
                                                            xtype: 'textarea',
                                                            name: 'shortDesc',
                                                            itemId: 'shortDesc',
                                                            fieldLabel: i18n.getKey('选项简述'),
                                                            height: 50
                                                        },
                                                        {
                                                            xtype: 'fileuploadv2',
                                                            width: 450,
                                                            hideTrigger: false,
                                                            isFormField: true,
                                                            isShowImage: true,
                                                            imageSize: 50,
                                                            valueUrlType: 'part',
                                                            allowFileType: ['image/*'],
                                                            msgTarget: 'none',
                                                            fieldLabel: i18n.getKey('图片'),
                                                            emptyText: '可自行输入 例: aa/bb/cc',
                                                            name: 'imageUrl',
                                                            itemId: 'imageUrl',
                                                            tipInfo: '产品页展示建议使用宽高比例为 3:4 的图片!',
                                                        },
                                                    ],
                                                    listeners: {
                                                        afterrender: function (form) {
                                                            var win = form.ownerCt,
                                                                record = win.record,
                                                                recordOptionId = record?.get('optionId'),
                                                                createOrEdit = win.createOrEdit,
                                                                isEdit = createOrEdit !== 'create',
                                                                optionIdComp = form.getComponent('optionId'),
                                                                optionsComp = win.outGrid,
                                                                ownerCtForm = optionsComp.ownerCt.ownerCt,
                                                                attributeComp = ownerCtForm.getComponent('attribute'),
                                                                attribute = attributeComp.getArrayValue(),
                                                                options = attribute['options'],
                                                                needFilterId = [];

                                                            optionsComp.store.proxy.data.forEach(item => {
                                                                if (isEdit) {
                                                                    if (item['optionId'] !== +recordOptionId) { //编辑排除本身optionId
                                                                        needFilterId.push(item['optionId'])
                                                                    }
                                                                } else {
                                                                    needFilterId.push(item['optionId'])
                                                                }
                                                            })

                                                            optionIdComp.store.proxy.data = controller.getFilterOptionsArr(options, needFilterId);
                                                            optionIdComp.store.load();
                                                        }
                                                    }
                                                },
                                            },
                                        },
                                    ],
                                    listeners: {
                                        // 这里管新建
                                        afterrender: function (form) {

                                            var win = form.ownerCt,
                                                createOrEdit = win.createOrEdit,
                                                data = controller.getProductAttributeStoreMemoryData(productId),
                                                needFilterId = data?.map(item => {
                                                    return item?.attribute?.id;
                                                }),
                                                storeData = JSON.parse(JSON.stringify(attributeGatherArr)),
                                                result = controller.getFilterAttributeData(storeData, needFilterId)

                                            if (createOrEdit==='create') {
                                                productAttributeStore.proxy.data = result;
                                                productAttributeStore.load();
                                            }

                                        }
                                    }
                                },
                            },
                        },
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            data && comp.diySetValue(data);
                        }
                    }
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            result = {};

                        callBack && callBack();
                        win.close();
                    }
                }
            },
        }).show();
    },
})
