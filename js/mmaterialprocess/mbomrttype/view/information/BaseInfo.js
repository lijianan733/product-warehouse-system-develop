Ext.define("CGP.mmaterialprocess.mbomrttype.view.information.BaseInfo", {
    extend: "Ext.form.Panel",
    alias: 'widget.baseinfo',

    model: 'CGP.mmaterialprocess.mbomrttype.model.RtType',
    padding: 30,
    defaults: {
        width: 450,
        labelAlign: 'left',
        labelWidth: 50
    },
    itemId: 'baseInfo',

    initComponent: function () {

        var me = this;


        me.title = i18n.getKey('description');
        me.columnCount = 1;

        me.items = [
            {
                xtype: 'textfield',
                readOnly: true,
                itemId: 'id',
                name: '_id',
                fieldStyle: 'background-color:silver',
                fieldLabel: i18n.getKey('id')
            },
            {
                xtype: 'textfield',
                itemId: 'name',
                name: 'name',
                fieldLabel: i18n.getKey('name')
            },
            {
                xtype: 'textfield',
                itemId: 'tags',
                name: 'tags',
                fieldLabel: i18n.getKey('tags')
            }/*,{
                xtype: 'textfield',
                itemId: 'parentId',
                hidden: true,
                name: 'parentId',
                fieldLabel: i18n.getKey('parentId')
            }*/
        ];

        me.callParent(arguments);

    },

    refreshData: function (record) {
        var me = this;

        me.loadRecord(record);
    }

})