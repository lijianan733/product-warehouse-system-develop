Ext.Loader.syncRequire(['CGP.mmaterialprocess.mbom.override.NodeInterface','CGP.mmaterialprocess.mbom.override.Model','CGP.mmaterialprocess.mbom.override.TreeStore']);
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.information.views.anewRelatedMaterial',{
    extend: 'Ext.window.Window',
    modal: true,
    width: 450,
    height: 150,
    initComponent: function(){
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.title = i18n.getKey('deployFixed');
        var rootNode = {};
        var store;
        Ext.Array.each(me.parentData.childItems,function(item){
            if(item.name == me.record.get('name')){
                rootNode = item.itemMaterial;
                store = Ext.create('CGP.mmaterialprocess.mbom.store.Material',{
                    root: rootNode
                });
                store.on('load',function(){
                    store.clearFilter();
                    store.filter('type', 'MaterialSpu', true, false, true);
                })
            }
        });
        me.items = [{
            xtype: 'form',
            border: false,
            padding: '10 10 0 10',
            items: [
                {
                    name: 'displayMaterial',
                    xtype: 'materialtreecombo',
                    fieldLabel: i18n.getKey('itemMaterial'),
                    itemId: 'displayMaterial',
                    store: store,
                    displayField: 'name',
                    valueField: 'id',
                    width: 350,
                    allowBlank: false,
                    treeWidth: 450,
                    selType: 'rowmodel',
                    editable: false,
                    extraColumn: [
                        {
                            text: i18n.getKey('type'),
                            flex: 1,
                            dataIndex: 'type',
                            renderer: function (value) {
                                var type;
                                if (value == 'MaterialSpu') {
                                    type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                                } else if (value == 'MaterialType') {
                                    type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                                }
                                return type;
                            }

                        }
                    ],
                    rootVisible: true,
                    selectChildren: false,
                    canSelectFolders: true,
                    value: me.record.get('itemMaterial').type == 'MaterialType' ? '' : me.record.get('itemMaterial').id,
                    multiselect: false,
                    extraListeners: {
                        beforeitemclick: function (view, record) {
                            if (record.get('type') == 'MaterialType') {
                                Ext.Msg.alert('提示', '请选择类型为MMU的物料!');
                                return false;
                            }
                        }/*,
                         expand: function(){
                         store.clearFilter();
                         store.filter('type', 'MaterialSpu', true, false, true);
                         }*/
                    },
                    listeners: {
                        //展开时显示选中状态
                        expand: function (field) {
                            var recursiveRecords = [];

                            function recursivePush(node, setIds) {
                                addRecRecord(node);
                                node.eachChild(function (nodesingle) {
                                    if (nodesingle.hasChildNodes() == true) {
                                        recursivePush(nodesingle, setIds);
                                    } else {
                                        addRecRecord(nodesingle);
                                    }
                                });
                            };
                            function addRecRecord(record) {
                                for (var i = 0, j = recursiveRecords.length; i < j; i++) {
                                    var item = recursiveRecords[i];
                                    if (item) {
                                        if (item.getId() == record.getId()) return;
                                    }
                                }
                                if (record.getId() <= 0) return;
                                recursiveRecords.push(record);
                            };
                            var node = field.tree.getRootNode();
                            recursivePush(node, false);
                            Ext.each(recursiveRecords, function (record) {
                                var id = record.get(field.valueField);
                                if (field.getValue() == id && !Ext.isEmpty(field.getValue())) {
                                    field.tree.getSelectionModel().select(record);
                                }
                            });
                        },
                        afterrender: function (comp) {
                            comp.tree.expandAll();
                        }
                    }
                }
            ]
        }];
        me.bbar = ['->',{
            xtype: 'button',
            text: i18n.getKey('confirm'),
            handler: function (comp) {
                var form = me.down('form');
                if(form.isValid()){
                    var newRecord = me.record.data;
                    var itemMaterial = {};
                    var id = form.getComponent('displayMaterial').getValue();
                    var name = form.getComponent('displayMaterial').getRawValue();
                    newRecord.itemMaterial = itemMaterial;
                    Ext.Object.each(me.record.data,function(key,value){
                        if(key == 'itemMaterial'){
                            me.record.set(key,{name: name,_id: id,idReference:"Material",clazz: 'com.qpp.qris.eds.domain.material.MMU'})
                        }else{
                            me.record.set(key,value)
                        }
                    });
                    me.close();
                }
            }
        }, {
            xtype: 'button',
            text: i18n.getKey('cancel'),
            handler: function (comp) {
                comp.ownerCt.ownerCt.close();
            }
        }];
        me.callParent(arguments);
    }

});
