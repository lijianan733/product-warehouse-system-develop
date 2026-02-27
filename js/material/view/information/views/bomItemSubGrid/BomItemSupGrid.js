Ext.define("CGP.material.view.information.views.bomItemSubGrid.BomItemSupGrid", {
    extend: "Ext.grid.Panel",
    defaults: {
        width: 150
    },
    autoScroll: true,
    store: Ext.create("CGP.material.store.BomItem", {
        data: []
    }),
    minHeight: 120,
    bodyStyle: 'border-color:silver;',
    header: {
        style: 'background-color:white;',
        color: 'black',
        border: '0 0 0 0'
    },
    viewConfig: {
        enableTextSelection: true
    },
    itemMaterialInfo: {},//关联物料信息
    constructor: function (config) {
        var me = this;
        //设置一个全局的方法
        if (!window.controller) {
            window.controller = Ext.create('CGP.material.controller.Controller');
        }
        me.columns = [
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                sortable: false,
                resizable: false,
                width: 70,
                tdCls: 'vertical-middle',
                menuDisabled: true,
                items: [
                    {
                        iconCls: 'icon_edit icon_margin',
                        tooltip: i18n.getKey('update'),
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var store = me.store;
                            var editOrNew = 'modify';
                            var bomItemType = record.get('clazz');
                            var isLeaf = arguments[0].ownerCt.data.isLeaf == true || arguments[0].ownerCt.data.isLeaf == 'true';//这是传进来的data配置
                            var parentId = arguments[0].ownerCt.data.parentId == 'root' || arguments[0].ownerCt.data.parentId == null;
                            var isCanSave = !(isLeaf && parentId);
                            window.controller.editBomItem(store, record, editOrNew, me.data, bomItemType, null, isCanSave);
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actiondelete',
                        tooltip: i18n.getKey('remove'),
                        isDisabled: function (gridView, rowIndex, colIndex, dom, record) {
                            var bomItemPanel = arguments[0].ownerCt.ownerCt;
                            if (bomItemPanel.isCreate) {
                                //新建流程中,继承的bomItem不能删除，只能转换为固定件,根据记录里面是否有isExtend来判断是否为继承的bomItem
                                return record.raw.isExtend;

                            } else {
                                //叶子节点，或者该物料没父节点
                                var isLeaf = arguments[0].ownerCt.data.isLeaf == true || arguments[0].ownerCt.data.isLeaf == 'true';
                                var parentId = arguments[0].ownerCt.data.parentId == 'root' || arguments[0].ownerCt.data.parentId == null;
                                var isHide = isLeaf && parentId;
                                return !isHide;
                            }
                        },
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var store = view.store;
                            var supStoreRecord = '';
                            var supStore = Ext.data.StoreManager.getByKey('BomItem');
                            for (var i = 0; i < supStore.getCount(); i++) {
                                supStoreRecord = supStore.getAt(i);
                                if (supStoreRecord.get('_id') == record.get('_id')) {
                                    break;
                                }
                            }
                            Ext.Msg.confirm('提示', '确定删除？', callback);

                            function callback(id) {
                                if (id === 'yes') {
                                    store.removeAt(rowIndex);
                                    supStore.remove(supStoreRecord);
                                    me.setVisible(me.store.getCount());
                                }
                            }
                        }
                    },
                    {
                        iconCls: 'icon_config icon_margin',
                        itemId: 'actionconfig',
                        tooltip: i18n.getKey('deployFixed'),
                        isDisabled: function () {
                            var isLeaf = arguments[0].ownerCt.data.leaf == true || arguments[0].ownerCt.data.leaf == 'true';
                            var isHide = isLeaf && arguments[4].get('clazz') != 'com.qpp.cgp.domain.bom.bomitem.FixedBOMItem';
                            return !isHide;
                        },
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var materialType = me.data.type;
                            var store = view.store;
                            if (record.get('clazz') == 'com.qpp.cgp.domain.bom.bomitem.OptionalBOMItem') {
                                window.controller.deployFixed(store, record, rowIndex, materialType);
                            } else if (record.get('clazz') == 'com.qpp.cgp.domain.bom.bomitem.UnassignBOMItem') {
                                window.controller.createFixed(store, record, rowIndex, materialType);
                            }
                        }
                    }
                ]
            },
            {
                dataIndex: '_id',
                text: i18n.getKey('id'),
                width: 100,
                tdCls: 'vertical-middle',
                itemId: '_id'
            },
            {
                dataIndex: 'name',
                text: i18n.getKey('name'),
                width: 120,
                tdCls: 'vertical-middle',
                itemId: 'name',
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                xtype: 'atagcolumn',
                dataIndex: 'itemMaterial',
                text: i18n.getKey('itemMaterial'),
                width: 250,
                itemId: 'itemMaterial',
                getDisplayName: function (value, metaData, record) {
                    //固定件显示，可选件和待定价用弹窗查看
                    if (record.get('clazz') == 'com.qpp.cgp.domain.bom.bomitem.FixedBOMItem') {
                        var materialId = value['_id'];
                        var material = {};
                        var itemMaterialInfo = me.itemMaterialInfo;
                        if (itemMaterialInfo[materialId]) {
                            material = itemMaterialInfo[materialId];
                        } else {
                            var url = adminPath + `api/materials/${materialId}/dto`;
                            JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
                                if (success) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    if (responseMessage.success) {
                                        material = responseMessage.data;
                                        itemMaterialInfo[materialId] = material;
                                    }
                                }
                            });
                        }
                        var extraInfo = '';
                        var materialBomConfigDTOS = record.get('materialBomConfigDTOS');
                        if (materialBomConfigDTOS && materialBomConfigDTOS.length > 0) {
                            extraInfo = `产品:${materialBomConfigDTOS[0].productDTO.name}<${materialBomConfigDTOS[0].productDTO.id}>;<br>` +
                                `Bom配置版本:${materialBomConfigDTOS[0].productConfigBom.configVersion}<${materialBomConfigDTOS[0].productConfigBom.id}>;<br>`;
                        }
                        //把加载下来的物料信息加到record中
                        record.material = material;
                        return '<a style="color: blue;" href="#">物料:'
                            + material.name + '<' + material['_id'] + '>;</a><br>' + extraInfo;
                    } else {
                        return '<a href="#" style="color: blue">查看物料</a>';
                    }
                },
                clickHandler: function (v, metaData, record) {
                    if (record.get('clazz') == 'com.qpp.cgp.domain.bom.bomitem.FixedBOMItem') {
                        var material = record.material;
                        var parentId = '';
                        if (material?.parentMaterialType) {
                            parentId = material.parentMaterialType['_id'];
                        }
                        window.controller.checkMaterial(material._id, material.leaf, parentId);
                    } else {
                        var materialBomConfigDTOS = record.get('materialBomConfigDTOS');
                        var allMaterialArr = [];
                        allMaterialArr.push(record.get('itemMaterial'));
                        allMaterialArr = allMaterialArr.concat(record.get('optionalMaterials'));
                        var ids = allMaterialArr.map(function (item) {
                            return item._id;
                        });
                        var storeData = [];
                        var url = adminPath + 'api/materials' +
                            '?page=1&start=0&limit=1000&filter=[{"name":"includeIds","value":"[' + ids.toString() + ']","type":"string"}]';
                        JSAjaxRequest(url, 'GET', false, false, false, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    storeData = responseText.data.content;
                                }
                            }
                        });
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            title: '查看物料',
                            layout: 'fit',
                            width: 800,
                            minHeight: 250,
                            items: [
                                {
                                    xtype: 'grid',
                                    store: {
                                        xtype: 'store',
                                        fields: ['_id', 'name', 'code', 'clazz'],
                                        data: storeData
                                    },
                                    columns: [
                                        {
                                            xtype: 'atagcolumn',
                                            text: i18n.getKey('id'),
                                            dataIndex: '_id',
                                            handler: function (value, metaData, record) {
                                                window.controller.checkMaterial(value, null, null);
                                            }
                                        },
                                        {
                                            text: i18n.getKey('name'),
                                            dataIndex: 'name',
                                            width: 180,
                                        },
                                        {
                                            text: i18n.getKey('code'),
                                            dataIndex: 'code',
                                            width: 180,
                                        },
                                        {
                                            text: i18n.getKey('type'),
                                            dataIndex: 'clazz',
                                            width: 80,
                                            renderer: function (value, metadata) {
                                                var type;
                                                if (value == 'com.qpp.cgp.domain.bom.MaterialSpu') {
                                                    type = '<div style="color: green">' + i18n.getKey('SMU') + '</div>'
                                                } else if (value == 'com.qpp.cgp.domain.bom.MaterialType') {
                                                    type = '<div style="color: blue">' + i18n.getKey('SMT') + '</div>'
                                                }
                                                return type;
                                            }
                                        },
                                        {
                                            text: i18n.getKey('额外信息'),
                                            dataIndex: 'extraInfo',
                                            flex: 1,
                                            minWidth: 250,
                                            renderer: function (value, metadata, record) {
                                                var extraInfo = '';
                                                if (materialBomConfigDTOS && materialBomConfigDTOS.length > 0) {
                                                    materialBomConfigDTOS.map(function (item) {
                                                        if (item.material._id == record.get('_id')) {
                                                            extraInfo = `产品:${item.productDTO.name}<${item.productDTO.id}>;<br>` +
                                                                `Bom配置版本:${item.productConfigBom.configVersion}<${item.productConfigBom.id}>;<br>`;
                                                        }
                                                    });
                                                }
                                                return extraInfo;
                                            }
                                        }
                                    ],
                                }
                            ]
                        });
                        win.show();
                    }
                }
            },
            {
                dataIndex: 'quantity',
                text: i18n.getKey('quantity'),
                itemId: 'quantity',
                width: 100,
                xtype: 'componentcolumn',
                tdCls: 'vertical-middle',
                renderer: function (value, metadata, record) {
                    //var returnStr = null;
                    var quantityDesc = record.get('quantityDesc');
                    if ((Ext.isEmpty(value) || value == 0) && !Ext.isEmpty(quantityDesc)) {
                        var id = JSGetUUID();
                        return {
                            //displayfield无click事件，故无法直接添加监听
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('quantityDesc'),
                            value: '<a href="#" id=' + id + '>' + '查看' + '</a>',
                            listeners: {
                                render: function (display) {
                                    var clickElement = document.getElementById(id);
                                    if (!Ext.isEmpty(clickElement)) {
                                        clickElement.addEventListener('click', function () {
                                            var valueString = JSON.stringify(quantityDesc, null, "\t");
                                            var win = Ext.create("Ext.window.Window", {
                                                id: "quantityDesc",
                                                modal: true,
                                                layout: 'fit',
                                                title: i18n.getKey('quantityDesc'),
                                                items: [
                                                    {
                                                        xtype: 'textarea',
                                                        fieldLabel: false,
                                                        width: 800,
                                                        height: 500,
                                                        value: valueString
                                                    }
                                                ]
                                            });
                                            win.show();
                                        }, false);
                                    }
                                }
                            }
                        };
                    } else {
                        if (value != 0) {
                            return value;
                        } else {
                            return '';
                        }
                    }
                }
            },
            {
                dataIndex: 'type',
                text: i18n.getKey('type'),
                width: 100,
                tdCls: 'vertical-middle',
                itemId: 'clazz',
                renderer: function (v, record) {
                    if (v == 'FixedBOMItem') {
                        return '固定件'
                    } else if (v == 'UnassignBOMItem') {
                        return '待定件'
                    } else {
                        return '可选件'
                    }
                }
            },
            {
                dataIndex: 'constraints',
                text: i18n.getKey('constraints'),
                width: 270,
                xtype: 'arraycolumn',
                sortable: false,
                lineNumber: 1,
                tdCls: 'vertical-middle',
                itemId: 'constraints',
                renderer: function (v, record) {
                    if (!Ext.isEmpty(v)) {
                        var clazzSplit = v['clazz'].split('.');
                        var clazz = clazzSplit.pop();
                        if (clazz == 'FixedQuantityConstraint') {
                            return i18n.getKey(clazz) + ':' + '{' + i18n.getKey('quantity') + '：' + v['quantity'] + '}'
                        } else if (clazz == 'RangeQuantityConstraint') {
                            return i18n.getKey(clazz) + ':' + '{' + i18n.getKey('predefineQuantity') + '：' + v['predefineQuantity'] + '&nbsp' +
                                i18n.getKey('step') + '：' + v['step'] + '}'
                        } else if (clazz == 'CalculatedQuantityConstraint') {
                            return i18n.getKey(clazz) + ':' + '{' + i18n.getKey('expression') + '：' + v['expression'] + '}'
                        } else if (clazz == 'FillQuantityConstraint') {
                            return i18n.getKey(clazz) + ':' + '{' + i18n.getKey('total') + '：' + v['total'] + '}'
                        } else if (clazz == 'InsertRatioConstraint') {
                            return i18n.getKey(clazz) + ':' + '{' + i18n.getKey('numerator') + '：' + v['numerator'] + '&nbsp' +
                                i18n.getKey('denominator') + '：' + v['denominator'] + '}'
                        }
                    }
                }
            },
            {
                dataIndex: 'isCompleted',
                text: i18n.getKey('isCompleted'),
                tdCls: 'vertical-middle',
                itemId: 'constraints',
                width: 100,
                renderer: function (value) {
                    return i18n.getKey(value);
                }
            }
        ]
        me.callParent(arguments)
    },
    initComponent: function () {
        var me = this;
        me.callParent(arguments);
        var store = me.getStore();
        store.on('datachanged', function (thisStore) {
            var count = thisStore.getCount();
            me.setVisible(count);
        })
    }

})
