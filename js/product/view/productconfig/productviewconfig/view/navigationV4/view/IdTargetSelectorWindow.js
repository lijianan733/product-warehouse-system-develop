/**
 * @author nan
 * @date 2025/8/18
 * @description TODO
 * 可以选择SMVT,PMVT,SbomTree的节点，
 * 支持以上三种的id选择
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.mmvt.view.GridTypeManagePage',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.LocationGrid'
])
Ext.define('CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.IdTargetSelectorWindow', {
    extend: 'Ext.window.Window',
    modal: true,
    width: 900,
    height: 600,
    constrain: true,
    title: i18n.getKey('IdTargetSelector'),
    idTextField: null,//外围的输入组件
    layout: 'fit',
    productViewConfigId: null,
    selectorType: 'idSelector',//idSelector or jsonPathSelector or codeSelector 三个组件
    targetSelect: null,
    materialPathField: null,//记录物料路径的field
    setJSONPath: function (type, selection) {
        var win = this;
        //组成特定的表达式 simplifyMaterialViews
        /* id
            $..simplifyMaterialViews[?((@.simplifySBOMMaterialViewTypeId== 17227192)|| (@.simplifySBOMMaterialViewTypeId == 454545454))]
            $..simplifyMaterialViews[?((@.productMaterialViewTypeId== 17227192)|| (@.productMaterialViewTypeId == 454545454))]
           var nodeTypeMapping = {
               'SMVT': 'simplifySBOMMaterialViewTypeId',
               'PMVT': 'productMaterialViewTypeId',
               'SBomNode': ''
           };
           code
           $..child[?((@.code== 'code'))]
           $..simplifyMaterialViews[?((@.mvtCode== 'code'))]
           */
        var result = '';
        var schemaVersion = win.targetSelect.getComponent('schemaVersion').getValue();
        if (schemaVersion == 1) {
            //id作为路径标识
            if (type == 'MMVT/SMVT/PMVT') {
                var arr = [];
                for (var i = 0; i < selection.length; i++) {
                    var id = selection[i].get('id') || selection[i].get('_id');
                    var clazz = selection[i].get('clazz');
                    var materialPath = selection[i].get('materialPath');
                    if (clazz == 'com.qpp.cgp.domain.simplifyBom.SimplifyMaterialViewType') {
                        arr.push('(@.simplifySBOMMaterialViewTypeId == ' + id + ')');
                    } else if (clazz == 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                        arr.push('(@.productMaterialViewTypeId == ' + id + ')');
                    } else if (clazz == 'com.qpp.cgp.domain.bom.MaterialMvt') {
                        //MMMVT需要同时指定material
                        arr.push(`((@.materialMvtId =='${id}')&&(@.smtPath=='${materialPath}'))`);
                    }
                }
                result = '$..simplifyMaterialViews[?(' + arr.join('||') + ')]';
            } else if (type == 'SBomNode') {
                var arr = [];
                for (var i = 0; i < selection.length; i++) {
                    //v3中的id换成了configId
                    arr.push('(@.configId== ' + selection[i].getId() + ')');
                }
                result = '$..child[?(' + arr.join('||') + ')]';
            }
        } else if (schemaVersion == 2) {
            //code作为路径标识
            if (type == 'MMVT/SMVT/PMVT') {
                var arr = [];
                for (var i = 0; i < selection.length; i++) {
                    var code = selection[i].get('code');
                    var clazz = selection[i].get('clazz');
                    var materialPath = selection[i].get('materialPath');
                    if (clazz == 'com.qpp.cgp.domain.bom.MaterialMvt') {
                        if (code) {
                            arr.push(`((@.mvtCode == '${code}')&&(@.smtPath =='${materialPath}'))`);
                        }
                    } else {
                        if (code) {
                            arr.push(`(@.mvtCode == '${code}')`);
                        }
                    }
                }
                result = '$..simplifyMaterialViews[?(' + arr.join('||') + ')]';
            } else if (type == 'SBomNode') {
                var arr = [];
                for (var i = 0; i < selection.length; i++) {
                    var code = selection[i].get('code');
                    if (code) {
                        arr.push(`(@.code== '${code}')`);
                    }
                }
                result = '$..child[?(' + arr.join('||') + ')]';
            }
        }
        win.idTextField.setValue(result);
    },
    /**
     * 把获取到的数据设置到界面中
     * @param type
     * @param selection
     */
    setId: function (type, selection) {
        var win = this;
        var schemaVersion = win.targetSelect.getComponent('schemaVersion').getValue();
        if (schemaVersion == 1) {
            //id输入
            var selectedId = selection[0].get('id') || selection[0].get('_id');
            win.idTextField.setValue(selectedId);

        } else if (schemaVersion == 2) {
            //code输入
            var code = selection[0].get('code');
            win.idTextField.setValue(code);
        }

        //如果是MMVT,设置materialPath字段的值
        if (selection[0].get('clazz') == 'com.qpp.cgp.domain.bom.MaterialMvt') {
            var materialPath = win.targetSelect.getComponent('materialPath');
            materialPath.setValue(selection[0].get('materialPath'));
        }
        //设置targetClazz字段
        if (type == 'MMVT/SMVT/PMVT') {
            var targetClazz = win.targetSelect.getComponent('targetClazz');
            targetClazz.setValue('SimplifyMaterialView');
            targetClazz.setDisabled(false);
        } else if (type == 'SBomNode') {
            var targetClazz = win.targetSelect.getComponent('targetClazz');
            targetClazz.setValue('SBNodeRuntime');
            targetClazz.setDisabled(false);
        }
    },
    initComponent: function () {
        var me = this;
        //jsonPathSelector这种类型的才需要多选
        var multiselect = (me.selectorType == 'jsonPathSelector');
        //获取三种mvt,全部数据
        var allMVTData = [];
        var url = adminPath + `api/materialMvts/productConfigView/${me.productViewConfigId}/getAllMvt`;
        JSAjaxRequest(url, 'GET', false, false, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    allMVTData = responseText.data;
                }
            }
        });
        me.items = [
            {
                xtype: 'container',
                layout: 'fit',
                getSelection: function () {
                    var me = this;
                    for (var i = 0; i < me.items.items.length; i++) {
                        var item = me.items.items[i];
                        if (item.hidden == false) {
                            if (item.itemId == 'mvtGrid') {
                                //跨页选中
                                return item.grid.selectedRecords.items;
                             /*   var selection = item.grid.getSelectionModel().getSelection();
                                return selection;*/
                            } else {
                                var selection = item.getSelectionModel().getSelection();
                                return selection;
                            }
                        }
                    }
                },
                items: [
                    {
                        xtype: 'location_grid',
                        itemId: 'mvtGrid',
                        allMVTData: allMVTData,
                        gridCfg: {
                            selModel: Ext.create((multiselect ? "Ext.selection.CheckboxModel" : 'Ext.selection.RowModel'), {
                                mode: multiselect ? 'simple' : "single",//multi,simple,single；默认为多选multi

                            }),
                            multiselect: multiselect,
                        }
                    },
                    {
                        xtype: 'treepanel',
                        store: Ext.create('CGP.product.view.productconfig.productviewconfig.view.navigationV4.store.SimplifyBomNodeTreeStore', {
                            productViewConfigId: me.productViewConfigId,
                            root: 'root',//root表示要查询哪个节点下的数据
                            listeners: {
                                load: function (store, partnerNode, nodes) {

                                    if (multiselect) {
                                        for (var i = 0; i < nodes.length; i++) {
                                            nodes[i].set('checked', false);
                                        }
                                    }
                                },
                            }
                        }),
                        collapsible: true,
                        useArrows: true,
                        hidden: true,
                        config: {
                            rootVisible: false,
                            viewConfig: {
                                stripeRows: true
                            }
                        },
                        autoScroll: true,
                        header: false,
                        children: null,
                        rootVisible: false,
                        itemId: 'SBomTree',
                        selModel: Ext.create('Ext.selection.RowModel', {
                            injectCheckbox: 0,//checkbox位于哪一列，默认值为0
                            mode: multiselect ? "simple" : 'multi',//multi,simple,single；默认为多选multi
                            checkOnly: multiselect,//如果值为true，则只用点击checkbox列才能选中此条记录
                            allowDeselect: true,//如果值true，并且mode值为单选（single）时，可以通过点击checkbox取消对其的选择
                            enableKeyNav: true,//开启/关闭在网格内的键盘导航。
                            showHeaderCheckbox: true
                        }),
                        listeners: {
                            afterrender: function (treePanel) {
                                treePanel.expandAll();
                            },
                            select: function (selectModel, record, index, obj) {

                                if (multiselect) {
                                    record.set('checked', true);
                                }

                            },
                            deselect: function (selectModel, record, index, obj) {

                                if (multiselect) {
                                    record.set('checked', false);
                                }
                            }
                        },
                        multiselect: multiselect,
                        columns: [
                            {
                                xtype: 'treecolumn',
                                text: i18n.getKey('simplifyBomNode'),
                                flex: 1,
                                sortable: false,
                                dataIndex: '_id',
                                renderer: function (value, metadata, record) {
                                    var result = record.get('description') + '(' + value + ')';
                                    return result
                                }
                            }, {
                                dataIndex: 'code',
                                text: i18n.getKey('code'),
                                width: 250,
                                renderer: function (value, metadata) {
                                    metadata.tdAttr = 'data-qtip="' + value + '"';
                                    return value;
                                }
                            },
                        ]
                    },
                ]
            }
        ];
        me.tbar = [
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('类型'),
                valueField: 'value',
                displayField: 'display',
                editable: false,
                value: 'MMVT/SMVT/PMVT',
                flex: 1,
                itemId: 'type',
                store: Ext.create('Ext.data.Store', {
                    fields: [{
                        name: 'value',
                        type: 'string'
                    }, {
                        name: 'display',
                        type: 'string'
                    }],
                    data: [
                        {
                            display: 'MMVT/SMVT/PMVT',
                            value: 'MMVT/SMVT/PMVT'
                        },
                        {
                            display: 'SBomNode',
                            value: 'SBomNode'
                        },
                    ]
                }),
                listeners: {
                    change: function (field, newValue, oldValue) {
                        var win = field.ownerCt.ownerCt;
                        var container = win.items.items[0];
                        var SBomTree = container.getComponent('SBomTree');
                        var mvtGrid = container.getComponent('mvtGrid');
                        SBomTree.setVisible(newValue == 'SBomNode');
                        mvtGrid.setVisible(newValue == 'MMVT/SMVT/PMVT');

                    }
                }
            }
        ];
        me.bbar = ['->', {
            xtype: 'button',
            text: i18n.getKey('confirm'),
            iconCls: 'icon_agree',
            handler: function () {
                var win = this.ownerCt.ownerCt;
                var container = win.items.items[0];
                var selection = container.getSelection();
                var tbar = win.getDockedItems('toolbar[dock="top"]')[0];
                var type = tbar.getComponent('type').getValue();
                //先清空materialPath字段数据
                var materialPath = win.targetSelect.getComponent('materialPath');
                materialPath.setValue();
                if (selection.length > 0) {
                    //targetClazz 分SBNodeRuntime SimplifyMaterialView
                    //在标识符选择器，和表达式类型中是需要配置
                    //schemaVersion 1 为id 2为code
                    switch (win.selectorType) {//判断是哪个组件
                        case 'jsonPathSelector': {
                            win.setJSONPath(type, selection);
                            break;
                        }
                        case 'idSelector': {
                            win.setId(type, selection);
                            break;
                        }
                        case 'codeSelector': {
                            win.setId(type, selection);
                            break;
                        }
                    }
                    win.close();
                } else {
                    Ext.Msg.alert('提示', '请选择一个节点');
                }
            }
        }, {
            xtype: 'button',
            text: i18n.getKey('cancel'),
            iconCls: 'icon_cancel',
            handler: function () {
                var win = this.ownerCt.ownerCt;
                win.close();
            }
        }];
        me.callParent();
    }
})