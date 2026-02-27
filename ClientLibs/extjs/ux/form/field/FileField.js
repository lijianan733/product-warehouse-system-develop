Ext.define('Ext.ux.form.field.FileField', {
    extend: 'Ext.ux.form.field.TriggerField',
    alias: ['widget.uxfilefield', 'widget.uxfileuploadfield'],


    buttonText: 'Browse...',


    buttonOnly: false,


    buttonMargin: 3,


    clearOnSubmit: true,


    extraFieldBodyCls: Ext.baseCSSPrefix + 'form-file-wrap',


    readOnly: true,
    errorText: null,

    triggerNoEditCls: '',


    componentLayout: 'triggerfield',


    childEls: ['browseButtonWrap'],

    initComponent: function () {
        var me = this;
        me.callParent(arguments);
        //me.on('afterrender',this.supporMultFn);
        me.on('change', this.fileChange);
    },

    validate: function () {
        var me = this, value;
        value = me.callParent(arguments);
        var dom = me.getEl().down("textarea").dom;
        if (me.rendered) {
            if (value == false) {
                dom.style.borderColor = "#CF4C35";
            } else {
                dom.style.borderColor = "#D9D9D9";
            }
        }
        return value;
    },

    fileChange: function (uxComponent, newValue, oldValue) {
        var me = uxComponent;
        var fileDom = me.getEl().down('input[type=file]');
        var files = fileDom.dom.files;
        var filePath = this.value;
        filePath = filePath.substring(0, filePath.lastIndexOf('\\') + 1);
        var str = [];
        if (newValue.search(/^\d[.]\s/) == -1) {
            var fileLength = files.length;
            if (fileLength > 10) {
                Ext.Msg.alert('提示', '上传文件数量不能超过10个,请重新选取！');
                this.setRawValue('');
            } else {
                for (var i = 0; i < fileLength; i++) {
                    str[i] = (i + 1).toString() + ".  " + filePath + files[i].name;

                }
                this.setRawValue(str.join('\n'));
            }
        }
        this.supporMultFn(this);
    },

    supporMultFn: function (field) {
        var typeArray = ["application/x-shockwave-flasse",
            "image/*", "flv-application/octet-stream"];
        var fileDom = field.getEl().down('input[type=file]');
        fileDom.dom.setAttribute("multiple", "multiple");
        if (!Ext.isEmpty(this.onlyImage) && this.onlyImage == true) {
            fileDom.dom.setAttribute("accept", typeArray.join(","));
        }
        if (!Ext.isEmpty(this.uploadFolder) && this.uploadFolder == true) {
            fileDom.dom.setAttribute('webkitdirectory', 'webkitdirectory');
        }
    },

    onRender: function () {
        var me = this,
            id = me.id,
            inputEl;

        me.callParent(arguments);

        inputEl = me.inputEl;
        inputEl.dom.name = '';


        me.button = new Ext.form.field.FileButton(Ext.apply({
            renderTo: id + '-browseButtonWrap',
            ownerCt: me,
            ownerLayout: me.componentLayout,
            //id: id + '-button',
            ui: 'default-toolbar-small',
            disabled: me.disabled,
            text: me.buttonText,
            iconCls: 'icon_folder',
            style: me.buttonOnly ? '' : me.getButtonMarginProp() + me.buttonMargin + 'px',
            inputName: me.getName(),
            listeners: {
                scope: me,
                change: me.onFileChange,
                click: me.supporMultFn
            }
        }, me.buttonConfig));
        me.fileInputEl = me.button.fileInputEl;

        if (me.buttonOnly) {
            me.inputCell.setDisplayed(false);
        }


        me.browseButtonWrap.dom.style.width = (me.browseButtonWrap.dom.lastChild.offsetWidth + me.button.getEl().getMargin('lr')) + 'px';
        if (Ext.isIE) {
            me.button.getEl().repaint();
        }
    },


    getTriggerMarkup: function () {
        return '<td id="' + this.id + '-browseButtonWrap"></td>';
    },


    onFileChange: function (button, e, value) {
        this.lastValue = null;
        Ext.form.field.File.superclass.setValue.call(this, value);
    },


    setValue: Ext.emptyFn,

    reset: function () {
        var me = this,
            clear = me.clearOnSubmit;
        if (me.rendered) {
            me.button.reset(clear);
            me.fileInputEl = me.button.fileInputEl;
            if (clear) {
                me.inputEl.dom.value = '';
            }
        }
        me.callParent();
    },

    onShow: function () {
        this.callParent();


        this.button.updateLayout();
    },

    onDisable: function () {
        this.callParent();
        this.button.disable();
    },

    onEnable: function () {
        this.callParent();
        this.button.enable();
    },

    isFileUpload: function () {
        return true;
    },

    extractFileInput: function () {
        var fileInput = this.button.fileInputEl.dom;
        this.reset();
        return fileInput;
    },

    restoreInput: function (el) {
        var button = this.button;
        button.restoreInput(el);
        this.fileInputEl = button.fileInputEl;
    },

    onDestroy: function () {
        Ext.destroyMembers(this, 'button');
        delete this.fileInputEl;
        this.callParent();
    },

    getButtonMarginProp: function () {
        return 'margin-left:';
    }
});