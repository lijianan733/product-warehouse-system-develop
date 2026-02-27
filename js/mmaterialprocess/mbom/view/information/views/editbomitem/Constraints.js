Ext.define("CGP.mmaterialprocess.mbom.view.information.views.editbomitem.Constraints", {
    extend: "Ext.grid.Panel",
    itemId: 'constraint',
    defaults: {
        width: 150
    },

    initComponent: function () {
        var me = this;

        me.title = i18n.getKey('constraints');
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.store = Ext.create("CGP.mmaterialprocess.mbom.store.Constraint", {
            data: []
        });
        me.columns = [
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                width: 60,
                sortable: false,
                resizable: false,
                menuDisabled: true,
                items: [
                    {
                        iconCls: 'icon_edit icon_margin',
                        itemId: 'actionedit',
                        tooltip: 'Edit',
                        handler: function (view, rowIndex, colIndex) {
                            var store = view.getStore();
                            var record = store.getAt(rowIndex);
                            var createOrEdit = 'edit';
                            controller.openConstraints(view, record, createOrEdit);
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actionremove',
                        tooltip: 'Remove',
                        handler: function (view, rowIndex, colIndex) {
                            var store = view.getStore();
                            store.removeAt(rowIndex);
                        }
                    }
                ]
            },
            {
                text: i18n.getKey('clazz'),
                dataIndex: 'clazz',
                width: 180,
                sortable: false,
                renderer: function (value, metadata, record) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    var clazzSplit = value.split('.');
                    return clazzSplit.pop();
                }

            },
            {
                text: i18n.getKey('value'),
                sortable: false,
                renderer: function (value, metadata, record) {
                    var clazz = record.get('clazz');
                    var displayValue;
                    if (clazz == 'com.qpp.cgp.domain.bom.constraint.RangeQuantityConstraint') {
                        displayValue = 'predefineQuantity：' + record.get('predefineQuantity') + '\n' + 'step：' + record.get('step');
                    } else if (clazz == 'com.qpp.cgp.domain.bom.constraint.FillQuantityConstraint') {
                        displayValue = 'total：' + record.get('total');
                    } else if (clazz == 'com.qpp.cgp.domain.bom.constraint.FixedQuantityConstraint') {
                        displayValue = 'quantity：' + record.get('quantity');
                    } else if (clazz == 'com.qpp.cgp.domain.bom.constraint.InsertRatioConstraint') {
                        displayValue = 'numerator：' + record.get('numerator') + '\n' + 'denominator：' + record.get('denominator');
                    } else if (clazz == 'com.qpp.cgp.domain.bom.constraint.CalculatedQuantityConstraint') {
                        displayValue = 'expression：' + record.get('expression');
                    }
                    metadata.tdAttr = 'data-qtip="' + displayValue + '"';
                    return displayValue;
                }

            }
        ];
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('add'),
                handler: function () {
                    var grid = this.ownerCt.ownerCt;
                    var editOrNew = 'create';
                    var filterData = grid.getStore().data.items;
                    controller.openConstraints(grid, null, editOrNew);
                }
            }
        ];
        me.callParent(arguments);
        me.content = me;
    },
    getValue: function () {
        var me = this;
        var dataArray = [];
        me.store.data.items.forEach(function (item) {
            var data = item.data;
            dataArray.push(data);

        });
        return dataArray;
    },

    refreshData: function (data) {

        var me = this;
        var store = me.getStore();

        store.removeAll();
        var dataArray = [];
        store.add(dataArray);


    }

});