Ext.define("CGP.product.edit.component.skuproductcusattribute.CustomerAttribute", {
    extend: "Ext.grid.Panel",

    initComponent: function () {
        var me = this;

        me.title = i18n.getKey('customAttribute');
        var notOptional = ['TextField', 'TextArea', 'Date', 'File', 'Canvas', 'DiyConfig', 'DiyDesign'];
        var managerOptions = me.controller.managerOptions;
        me.columns = [
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                sortable: false,
                resizable: false,
                menuDisabled: true,
                items: [
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actiondelete',
                        tooltip: "Remove",
                        handler: function (view, rowIndex, colIndex) {
                            var store = view.getStore();
                            store.removeAt(rowIndex);
                        },
                        isDisabled: function (view, rowIndex, colIndex, item, record) {
                            return record.get('inputType') == 'DiyDesign';
                        }
                    }
                ]
            },
            {
                dataIndex: 'name',
                text: i18n.getKey('name'),
                editor: {
                    xtype: 'textfield',
                    allowBlank: false
                }
            },
            {
                dataIndex: 'required',
                text: i18n.getKey('required'),
                editor: {
                    xtype: 'combo',
                    store: new Ext.data.ArrayStore({
                        fields: ['name1'],
                        data: [
                            [true],
                            [false]
                        ]
                    }),
                    displayField: 'name1',
                    valueField: 'name1'
                }
            },
            {
                dataIndex: 'inputType',
                text: i18n.getKey('inputType'),
                editor: {
                    editable: false,
                    name: 'inputType',
                    xtype: 'combo',
                    store: new Ext.data.ArrayStore({
                        fields: [
                            'name'
                        ],
                        data: [
                            ['TextField'],
                            ['TextArea'],
                            ['Date'],
                            ['File'],
                            ['Canvas'],
                            ['DropList'],
                            ['CheckBox'],
                            ['RadioButtons'],
                            ['YesOrNo'],
                            ['Color']
                        ]
                    }),
                    fieldLabel: i18n.getKey('inputType'),
                    displayField: 'name',
                    valueField: 'name',
                    allowBlak: false
                }
            },
            {
                dataIndex: 'sortOrder',
                text: i18n.getKey('sortOrder'),
                editor: {
                    xtype: 'numberfield',
                    allowBlack: true
                }
            },
            {
                dataIndex: 'validationExp',
                text: i18n.getKey('validationExp'),
                editor: {
                    xtype: 'textfield',
                    allowBlack: true
                }
            },
            {
                text: i18n.getKey('Operation'),
                intemId: 'operator',
                width: 150,
                xtype: 'componentcolumn',
                renderer: function (value, metadata, record, rowIndex) {
                    if (Ext.isEmpty(record.get('inputType'))) {
                        return '';
                    }
                    //?有option的inputType不提供manager option操作
                    if (!Ext.Array.contains(notOptional, record.get('inputType'))){
                        return {
                            xtype : 'displayfield',
                            value : '<a href="#")>'+i18n.getKey('managerOptions')+'</a>',
                            listeners : {
                                render : function(display){
                                    display.getEl().on("click",function(){
                                        managerOptions(record.get('id'));
                                    });
                                }
                            }
                        }
                    }

                }
            }
        ];
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('addCustomAttr'),
                handler: function () {
                    var grid = this.ownerCt.ownerCt;
                    grid.getView().componentLayoutCounter = 3;
                    grid.getStore().insert(0, new CGP.model.ProductCustomAttribute({
                        id: --me.customAttributeId,
                        name: 'new',
                        required: false,
                        inputType: 'TextArea',
                        options: []
                    }));
                    me.plugins[0].startEdit(0, 0);
                }
            }
        ];
        me.callParent(arguments);
    }
})