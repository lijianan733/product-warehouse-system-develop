Ext.define('Ext.ux.form.field.DateScopeField', {
    extend: 'Ext.form.FieldSet',
    alias: 'widget.datescopefield',
    mixins: ['Ext.ux.util.ResourceInit'],


    border: false,
    width: 280,
    fromLabelWidth: 70,
    toLabelWidth: 20,


    initComponent: function () {

        var me = this;



        var amount = me.fromLabelWidth + me.toLabelWidth;


        me.layout = {
            type: 'table',
            columns: 2
        };

        me.items = [{
            xtype: 'datefield',
            fieldLabel: me.fieldLabel,
            name: me.name + '@from',
            itemId: '_from',
            labelWidth: me.fromLabelWidth,
            width: (me.width - amount) / 2 + me.fromLabelWidth - 10,
            style: 'margin-right:5px'
        }, {
            xtype: 'datefield',
            fieldLabel: i18n.getKey('to'),
            name: me.name + '@to',
            itemId: '_to',
            labelWidth: me.toLabelWidth,
            width: (me.width - amount) / 2 + me.toLabelWidth - 10
        }];


        me.callParent(arguments);
    }


})