Ext.define('CGP.mmaterialprocess.technologycategory.view.AddChildTech', {
    extend: 'Ext.window.Window',
    modal: true,
    /**
     * @cfg {Ext.util.MixedCollection} collection
     * 記錄所有選中的產品ID集合，實現在批量生成時記錄各產品頁面選擇產品狀態
     * 實現再次打開選擇產品頁面是恢復產品選中狀態
     */
    collection: new Ext.util.MixedCollection(),
    layout: 'fit',
    width: 900,
    height: 650,
    constrain: true,
    maximizable: true,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('technology');
        var store = Ext.create('CGP.mmaterialprocess.technologycategory.store.Technology');
        var filterData = me.filterData;
        store.on('load', function (store, records, options) {

            var grid = Ext.getCmp('selectTechs');
            //遍历collection恢复翻页选中的产品
            Ext.Array.each(me.collection, function () {
                for (var i = 0; i < records.length; i++) {
                    var record = records[i];
                    if (me.collection.containsKey(record.get("id"))) {
                        grid.getSelectionModel().select(i, true, false);    //选中record，并且保持现有的选择，不触发选中事件
                    }
                }
            });
        });
        me.store = store;

        var grid = Ext.create('CGP.common.commoncomp.QueryGrid', {
            header: false,
            gridCfg: {
                editAction: false,
                deleteAction: false,
                store: me.store,
                viewConfig: {
                    enableTextSelection: true/*,
                     plugins: [
                     Ext.create('Ext.grid.plugin.DragDrop', {

                     })
                     ],
                     listeners: {
                     'drop': function () {
                     this.refresh();
                     }
                     }*/
                },
                defaults: {
                    width: 180

                },
                columns: [
                    {
                        text: i18n.getKey('id'),
                        dataIndex: '_id',
                        xtype: 'gridcolumn',
                        width: 180,
                        tdCls: 'vertical-middle',
                        itemId: 'id',
                        sortable: true
                    },
                    {
                        text: i18n.getKey('name'),
                        dataIndex: 'name',
                        width: 180,
                        xtype: 'gridcolumn',
                        itemId: 'name',
                        tdCls: 'vertical-middle',
                        sortable: true,
                        renderer: function (value, metadata) {
                            metadata.tdAttr = 'data-qtip="' + value + '"';
                            return value;
                        }
                    },
                    {
                        text: i18n.getKey('code'),
                        dataIndex: 'code',
                        width: 180,
                        xtype: 'gridcolumn',
                        itemId: 'code',
                        sortable: true,
                        tdCls: 'vertical-middle',
                        renderer: function (value, metadata) {
                            metadata.tdAttr = 'data-qtip="' + value + '"';
                            return value;
                        }
                    },
                    {
                        text: i18n.getKey('type'),
                        dataIndex: 'clazz',
                        xtype: 'gridcolumn',
                        width: 180,
                        tdCls: 'vertical-middle',
                        itemId: 'type',
                        sortable: false,
                        renderer: function (value, metadata) {
                            var resultValue = value.split('.').pop();
                            return '<div style="color: green">' + i18n.getKey(resultValue) + '</div>';
                        }
                    }
                ]
            },
            filterCfg: {
                height: 100,
                header: false,
                defaults: {
                    width: 280,
                    isLike: false
                },
                items: [
                    {
                        name: '_id',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('id'),
                        itemId: 'id'
                    },
                    {
                        name: 'name',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('name'),
                        itemId: 'name'
                    },
                    {
                        name: 'code',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('code'),
                        itemId: 'code'
                    },
                    {
                        name: 'clazz',
                        xtype: 'combo',
                        store: Ext.create('Ext.data.Store', {
                            fields: ['name', 'value'],
                            data: [
                                {name: 'tech', value: 'com.qpp.qris.eds.domain.tech.Tech'},
                                {
                                    name: 'techType', value: 'com.qpp.qris.eds.domain.tech.TechType'
                                }, {
                                    name: 'techRouting', value: 'com.qpp.qris.eds.domain.tech.TechRouting'
                                }
                            ]
                        }),
                        editable: false,
                        displayField: 'name',
                        valueField: 'value',
                        queryMode: 'local',
                        fieldLabel: i18n.getKey('type'),
                        itemId: 'type'
                    }, {
                        name: 'category.idReference',
                        xtype: 'textfield',
                        hidden: true,
                        value: me.category.idReference,
                        itemId: 'category'
                    }
                    /*    ,{
                            xtype : 'textfield',
                            name : 'excludeIds',
                            hidden : true,
                            isLike: false,
                            isArray: true,
                            value : function(){
                                var selfTechRoutingId = JSGetQueryString('techId');
                                if(Ext.isEmpty(filterData)){
                                    return [selfTechRoutingId];
                                }else{
                                    var value = [];
                                    for(var i = 0 ; i < filterData.length;i++){
                                        value.push( filterData[i].get("_id"));
                                    }
                                    value.push(selfTechRoutingId);
                                    return value;
                                }
                            }()
                        }*/
                ]
            }
        });
        me.items = [grid];
        me.bbar = ["->", {
            xtype: 'button',
            text: i18n.getKey('confirm'),
            handler: function () {
                var data = [];

                var selectedRecord = me.down('grid').getSelectionModel().getSelection();
                for (var i = 0; i < selectedRecord.length; i++) {
                    data.push(selectedRecord[i].raw);
                }

                me.existStore.add(data);
                me.close();
            }
        }, {
            xtype: 'button',
            text: i18n.getKey('cancel'),
            handler: function () {
                me.close();
            }
        }];

        me.callParent(arguments);
    }
});
