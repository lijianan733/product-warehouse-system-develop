/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.character.processcharacter.view.process.MMUInputCharacterGrid',
    'CGP.mmaterialprocess.character.processcharacter.view.process.ProcessCMYKCharacterGrid',
    'CGP.mmaterialprocess.character.processcharacter.view.process.ProcessCMYKLargeInkCharacterGrid'
])
Ext.define('CGP.mmaterialprocess.character.processcharacter.view.process.ProcessCharacterTab', {
    extend: 'Ext.tab.Panel',
    alias: 'widget.processcharactertab',
    rawData: null,
    getValue: function () {
    },
    setValue: function (data) {
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.isValid() == false) {
                isValid = false;
                me.setActiveTab(item);
                break;
            }
        }
        return isValid;
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'mmuinput_character_grid',
                itemId: 'MMUInputCharacterGrid',
                title: i18n.getKey('inputMaterial') + i18n.getKey('character')
            },
            {
                xtype: 'process_CMYK_character_grid',
                itemId: 'processCMYKCharacterGrid',
                title: i18n.getKey('排版用色特征配置')
            },
            {
                xtype: 'process_cmyk_large_ink_character_grid',
                itemId: 'processCMYKLargeInkCharacterGrid',
                title: i18n.getKey('排版墨位特征配置')
            },
        ];
        me.callParent();
        me.on('afterrender', function () {
            var me = this;
            var _id = JSGetQueryString('_id');
            var clazz = JSGetQueryString('clazz');
            if (_id && clazz) {
                var panel = null;
                //输入物料特征
                if (clazz == 'com.qpp.qris.eds.domain.process.character.v2.ProcessInputDescriptionV2') {
                    panel = me.getComponent('MMUInputCharacterGrid');

                } else if (clazz == 'com.qpp.qris.eds.domain.process.character.v2.ImpressionColorRangeDescription') {
                    panel = me.getComponent('processCMYKCharacterGrid');

                } else if (clazz == 'com.qpp.qris.eds.domain.process.character.v2.ImpressionLargeInkDescription') {
                    panel = me.getComponent('processCMYKLargeInkCharacterGrid');
                }
                me.setActiveTab(panel);
                var toolbar = panel.filter;
                var _idCmp = toolbar.getComponent('_id');
                _idCmp.setValue(_id);
            }
        })
    }
})