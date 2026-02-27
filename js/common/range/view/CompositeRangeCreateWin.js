/**
 * @Description:
 * @author nan
 * @date 2024/10/24
 */
Ext.Loader.syncRequire([
    'CGP.common.range.view.SimpleRangeFieldContainer'
])
Ext.define('CGP.common.range.view.CompositeRangeCreateWin', {
    modal: true,
    constrain: true,
    extend: 'Ext.window.Window',
    title: '数值范围区间',
    alias: 'widget.composite_range_create_win',
    skuAttribute: null,
    contentAttributeStore: null,
    defaults: {},
    layout: 'fit',
    record: null,
    width: 700,
    maxHeight: 800,
    initComponent: function () {
        var me = this;
        me.items = [{
            xtype: 'simple_range_fieldcontainer',
            name: 'range',
            itemId: 'single',
            margin: '5 25',
            allowBlank: false,
            skuAttribute: me.skuAttribute,
            contentAttributeStore: me.contentAttributeStore
        }];
        me.bbar = {
            xtype: 'bottomtoolbar',
            saveBtnCfg: {
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var single = win.getComponent('single');
                    if (single.isValid()) {
                        var data = single.getValue();
                        console.log(data);
                        if (win.createOrEdit == 'edit') {
                            for (var i in win.record.raw) {
                                win.record.set(i, data[i]);
                            }
                        } else if (win.createOrEdit == 'create') {
                            win.record.appendChild(data);
                            win.record.expand();
                        }
                        win.close();
                    }
                }
            }
        }
        me.callParent();
    }

})