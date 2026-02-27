Ext.Loader.syncRequire([
    'CGP.productattributeversion.view.OperatorButton'
])
Ext.onReady(function () {
    var allowDelete = true;
    var controller = Ext.create("CGP.productattributeversion.controller.Controller");
    var mainCategoryId = JSGetQueryString('mainCategoryId');
    var productId = JSGetQueryString('productId');
    var productInfo = controller.getProductInfo(productId);
    var isSku = productInfo['type'] === 'SKU';
    var configurableProductId = productInfo.configurableProductId;
    var isSpecialSku = isSku && Ext.isEmpty(configurableProductId);//是sku且没有父可配置产品
    var isGeneralSku = isSku && !Ext.isEmpty(configurableProductId);//是sku且有父可配置产品
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('产品属性版本'),
        block: 'productattributeversion',
        editPage: 'edit.html',
        tbarCfg: {
            hiddenButtons: ['read', 'clear', 'help', 'export'],
            disabledButtons: ['read', 'clear', 'help', 'export'],
            btnCreate: {
                handler: function () {
                    JSOpen({
                        id: 'productattributeversion_edit',
                        url: path + 'partials/productattributeversion/create.html' +
                            '?productId=' + productId +
                            '&mainCategoryId=' + mainCategoryId,
                        title: i18n.getKey('create') + '_' + i18n.getKey('属性版本'),
                        refresh: true
                    });
                },
            },
            btnDelete: {
                hidden: !allowDelete,
                handler: function (btn) {
                    var queryGrid = btn.ownerCt.ownerCt.ownerCt,
                        grid = queryGrid.grid,
                        ids = [],
                        data = grid.getSelectionModel().getSelection();

                    data.forEach(item => {
                        ids.push(item['internalId']);
                    })

                    var isIncludingOther = data.every(item => {
                        var {status} = item.data;
                        return status === 'DRAFT';
                    })

                    if (!isIncludingOther) {
                        return Ext.Msg.alert('提示', `仅允许删除草稿状态版本!`);
                    }

                    if (ids.length > 0) {
                        var url = adminPath + `api/versionProductAttributes/all?ids=${ids.join(',')}`;
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('确定删除？'), function (select) {
                            if (select === 'yes') {
                                controller.deleteQuery(url, function () {
                                    grid.store.load();
                                });
                            }
                        });
                    }
                }
            },
            btnImport: {
                hidden: false,
                disabled: false,
                iconCls: 'icon_copy',
                text: i18n.getKey('复制'),
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    var selection = grid.getSelectionModel().getSelection();
                    if (selection.length > 1) {
                        Ext.Msg.alert(i18n.getKey('prompt'), '请只选择一条记录进行复制');
                    } else if (!selection.length) {
                        Ext.Msg.alert(i18n.getKey('prompt'), '请指定一条需要复制的记录');
                    } else {
                        var data = selection[0].data,
                            name = data['displayName'],
                            isSku = data['type'] === 'SKU',
                            versionProductAttributeId = selection[0].getId();

                        JSOpen({
                            id: 'copy_product',
                            url: path + 'partials/product/productcopy/main.html' +
                                '?productId=' + productId +
                                '&name=' + name +
                                '&isSku=' + isSku +
                                '&versionProductAttributeId=' + versionProductAttributeId
                            ,
                            title: i18n.getKey(`属性版本复制(${versionProductAttributeId})`),
                            refresh: true
                        })
                    }
                },
            },
            btnConfig: {
                hidden: false,
                disabled: false,
                width: 200,
                text: i18n.getKey('<font color="red">根据旧配置创建属性版本</font>'),
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    //获取产品配置id
                    var url = adminPath + 'api/productConfigs/products/' + productId;
                    var productConfigId = '';
                    JSAjaxRequest(url, 'GET', false, false, false, function (require, success, response) {
                        if (success) {
                            var response = Ext.JSON.decode(response.responseText);
                            var success = response.success;
                            if (success) {
                                productConfigId = response.data.id;
                            }
                        }
                    });
                    var store = Ext.create('CGP.product.view.productconfig.productbomconfig.store.ProductBomConfigStore', {
                        params: {
                            filter: '[{"name":"productConfigId","value":' + productConfigId + ',"type":"number"}]'
                        }
                    });
                    var win = Ext.create('Ext.window.Window', {
                        modal: true,
                        constrain: true,
                        title: '根据旧配置创建属性版本',
                        layout: 'fit',
                        items: [
                            {
                                xtype: 'errorstrickform',
                                layout: {
                                    type: 'vbox',
                                    align: 'center',
                                    pacK: 'center'
                                },
                                defaults: {
                                    margin: '5 25',
                                },
                                itemId: 'form',
                                items: [
                                    {
                                        //'DRAFT', 'TEST', 'RELEASE'
                                        xtype: 'combo',
                                        name: 'type',
                                        itemId: 'type',
                                        fieldLabel: i18n.getKey('创建方式'),
                                        valueField: 'value',
                                        displayField: 'display',
                                        editable: false,
                                        allowBlank: false,
                                        store: {
                                            xtype: 'store',
                                            fields: ['value', 'display'],
                                            data: [{
                                                value: 'auto',
                                                display: '获取最新的Bom配置来创建'
                                            }, {
                                                value: 'custom',
                                                display: '自行指定Bom配置来创建'
                                            }],
                                        },
                                        listeners: {
                                            change: function (field, newValue, oldValue) {
                                                var bomId = field.ownerCt.getComponent('bomId');
                                                bomId.setDisabled(newValue != 'custom');
                                                bomId.setVisible(newValue == 'custom')
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'gridcombo',
                                        name: 'bomId',
                                        itemId: 'bomId',
                                        editable: false,
                                        allowBlank: false,
                                        hidden: true,
                                        fieldLabel: i18n.getKey('产品Bom配置'),
                                        displayField: 'id',
                                        valueField: 'id',
                                        store: store,
                                        disabled: true,
                                        matchFieldWidth: false,
                                        gridCfg: {
                                            width: 550,
                                            height: 400,
                                            columns: [
                                                {
                                                    text: i18n.getKey('id'),
                                                    dataIndex: 'id',
                                                    itemId: 'id',
                                                    sortable: true,
                                                    width: 100
                                                },
                                                {
                                                    text: i18n.getKey('status'),
                                                    dataIndex: 'status',
                                                    itemId: 'status',
                                                    renderer: function (value, metaData, record) {
                                                        var status = {
                                                            '0': '删除',
                                                            '1': '草稿',
                                                            '2': '测试',
                                                            '3': '上线'
                                                        };
                                                        return status[value];
                                                    }
                                                },
                                                {
                                                    text: i18n.getKey('configVersion'),
                                                    dataIndex: 'configVersion',
                                                    itemId: 'configVersion',
                                                    renderer: function (value) {
                                                        return '<font color="green">' + value + '</font>'
                                                    }
                                                },
                                                {
                                                    text: i18n.getKey('configValue'),
                                                    dataIndex: 'configValue',
                                                    itemId: 'configValue'
                                                },
                                                {
                                                    text: i18n.getKey('productMaterialId'),
                                                    dataIndex: 'productMaterialId',
                                                    minWidth: 110,
                                                    itemId: 'productMaterialId',
                                                },
                                            ],
                                            bbar: {
                                                xtype: 'pagingtoolbar',
                                                store: store,
                                            },
                                        },
                                        diyGetValue: function () {
                                            var me = this;
                                            return me.getSubmitValue()[0];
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
                                    var form = win.getComponent('form');
                                    if (form.isValid()) {
                                        var data = form.getValue();
                                        var url = adminPath + 'api/versionProductAttributes/copy' +
                                            '?productId=' + productId +
                                            '&bomId=' + (data.bomId ? data.bomId : '');
                                        JSAjaxRequest(url, 'POST', true, {"impressionCopy": true}, '生成成功!', function (require, success, response) {
                                            grid.store.load();
                                            win.close();
                                        }, true, {timeout: 300000});
                                    }
                                }
                            }
                        }
                    });
                    win.show();
                },
            },
        },
        gridCfg: {
            store: Ext.create("CGP.productattributeversion.store.ProductAttributeVersionStore", {
                /*
                                listeners: {
                                    load: function (store, records) {
                                        page.grid.toolbar.getComponent('btnImport').setDisabled(records.length > 0)
                                    }
                                }
                */
            }),
            frame: false,
            deleteAction: allowDelete,
            deleteActionHandler: function (gridView, rowIndex, colIndex, view, event, record, dom) {
                const grid = gridView.ownerCt,
                    id = record.getId(),
                    status = record.get('status'),
                    isIncludingRelease = status === 'DRAFT',
                    url = adminPath + `api/versionProductAttributes/all?ids=${id}`;

                if (!isIncludingRelease) {
                    return Ext.Msg.alert('提示', `仅允许删除草稿状态版本!`);
                }

                Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('确定删除？'), function (select) {
                    if (select === 'yes') {
                        controller.deleteQuery(url, function () {
                            grid.store.load();
                        });
                    }
                });
            },
            editActionHandler: function (gridView, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                JSOpen({
                    id: 'productattributeversion_edit',
                    url: path + 'partials/productattributeversion/edit.html' +
                        '?id=' + record.getId() +
                        '&productId=' + productId +
                        '&isSku=' + isSku +
                        '&mainCategoryId=' + mainCategoryId +
                        '&isSpecialSku=' + isSpecialSku +
                        '&attributeVersionId=' + record.getId(),
                    title: i18n.getKey('edit') + '_' + i18n.getKey('属性版本') + '(' + record.getId() + ')',
                    refresh: true
                });
            },
            deleteActionConfig: {
                // disabled: true
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    width: 100,
                    dataIndex: '_id',
                    isLike: false,
                    sortable: true
                },
                {
                    text: i18n.getKey('operator'),
                    width: 100,
                    xtype: "componentcolumn",
                    renderer: function (value, metadata, record) {
                        var attributeVersionStore = page.grid.store;
                        return {
                            xtype: 'operator_button',
                            attributeVersionId: record.getId(),
                            attributeStatus: record.get('status'),
                            productInfo: productInfo,
                            attributeVersionStore: attributeVersionStore
                        };
                    }
                },
                {
                    text: i18n.getKey('status'),
                    dataIndex: 'status',
                    width: 100,
                    renderer: function (value, metadata, record) {
                        //'DRAFT', 'TEST', 'RELEASE'
                        if (value == 'DRAFT') {
                            return '<font color="orange" style="font-weight: bold">草稿</font>';
                        } else if (value == 'TEST') {
                            return '<font color="red" style="font-weight: bold">测试</font>';
                        } else if (value == 'RELEASE') {
                            return '<font color="green" style="font-weight: bold">上线</font>';
                        }
                    }
                },
                {
                    text: i18n.getKey('version'),
                    dataIndex: 'version',
                    width: 100,
                },
                {
                    text: i18n.getKey('remark'),
                    dataIndex: 'remark',
                    width: 250,
                },
                {
                    xtype: 'booleancolumn',
                    width: 250,
                    dataIndex: 'attributeRelationDesignMethod',
                    text: i18n.getKey('builder是否重算designMethod'),
                },
                {
                    xtype: 'arraycolumn',
                    text: i18n.getKey('关联的Bom配置Id'),
                    dataIndex: 'bomCompatibilityIds',
                    width: 300,
                    sortable: false,
                    lineNumber: 5,
                    itemId: 'bomCompatibilityIds'
                },
                {
                    text: i18n.getKey('创建日期'),
                    dataIndex: 'createdDate',
                    width: 150,
                    renderer: function (value, metadata, record) {
                        metadata.style = "color: gray";
                        value = Ext.Date.format(new Date(value), 'Y/m/d H:i');
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return '<div style="white-space:normal;">' + value + '</div>';
                    }
                },
                {
                    text: i18n.getKey('修改日期'),
                    dataIndex: 'modifiedDate',
                    minWidth: 150,
                    flex: 1,
                    renderer: function (value, metadata, record) {
                        if (value) {
                            metadata.style = "color: gray";
                            value = Ext.Date.format(new Date(value), 'Y/m/d H:i');
                            metadata.tdAttr = 'data-qtip="' + value + '"';
                            return '<div style="white-space:normal;">' + value + '</div>';
                        }
                    }
                },
            ]
        },
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'numberfield',
                    isLike: false,
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                { //'DRAFT', 'TEST', 'RELEASE'
                    xtype: 'combo',
                    name: 'status',
                    itemId: 'status',
                    fieldLabel: i18n.getKey('status'),
                    valueField: 'value',
                    displayField: 'display',
                    editable: false,
                    store: {
                        fields: ['value', 'display'],
                        data: [
                            {
                                value: 'DRAFT',
                                display: '草稿'
                            },
                            {
                                value: 'TEST',
                                display: '测试'
                            },
                            {
                                value: 'RELEASE',
                                display: '上线'
                            }
                        ],
                    }
                },
                {
                    xtype: 'textfield',
                    name: 'remark',
                    itemId: 'remark',
                    fieldLabel: i18n.getKey('remark'),
                },
                {
                    name: 'product._id',
                    xtype: 'hiddenfield',
                    isLike: false,
                    isNumber: true,
                    fieldLabel: i18n.getKey('productId'),
                    itemId: 'productId',
                    value: JSGetQueryString('productId')
                },
            ]
        }
    });
});
